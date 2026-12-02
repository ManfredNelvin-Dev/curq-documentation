"""
Custom Sphinx extensions and build-time context generators for CURQ documentation.
"""

from datetime import datetime
import hashlib
from pathlib import Path
import re
import sys
from typing import Any, Dict, List

from docutils import nodes
import sphinx.transforms.i18n

from .git_metadata import get_git_file_dates_for_ref
from .modules_context import build_modules_context
from .whats_new import get_whats_new_from_git

# Ensure parent directory is in sys.path to import module_registry
root_dir = Path(__file__).resolve().parent.parent
if str(root_dir) not in sys.path:
    sys.path.insert(0, str(root_dir))

from module_registry import MODULE_REGISTRY  # noqa: E402

# Patch Sphinx i18n msgstr publisher for Markdown:
# When using myst_parser, headings starting with an integer and a period (e.g., '1. ', '2. ')
# are parsed as CommonMark ordered list items (<enumerated_list>) instead of titles/paragraphs.
# This causes Sphinx's i18n transform to silently discard the title translation.
# Escaping the dot ('1\. ') prevents CommonMark list parsing and correctly generates title nodes.
_orig_publish_msgstr = sphinx.transforms.i18n.publish_msgstr


def _patched_publish_msgstr(app, source, source_path, source_line, config, settings):
    if isinstance(source, str) and re.match(r"^\d+\.\s", source):
        source = re.sub(r"^(\d+)\.\s", r"\1\\. ", source)
    return _orig_publish_msgstr(app, source, source_path, source_line, config, settings)


sphinx.transforms.i18n.publish_msgstr = _patched_publish_msgstr

__all__ = [
    "build_modules_context",
    "get_whats_new_from_git",
    "get_git_file_dates_for_ref",
    "setup",
]


def get_available_doc_versions(app) -> List[str]:
    """
    Returns available doc versions for single-version builds.
    In local preview / single-version builds (such as make livehtml), returns
    an empty list so only the active local version is displayed without Git tags.
    Set SMV_SHOW_TAGS_IN_SINGLE_VERSION=1 if Git tags are ever desired in single-version builds.
    """
    import os
    if not os.getenv("SMV_SHOW_TAGS_IN_SINGLE_VERSION"):
        return []

    import subprocess
    import re

    doc_version = getattr(app.config, "version", "18.0")
    tag_pattern = getattr(app.config, "smv_tag_whitelist", r"^v?\d+(\.\d+)*$")
    try:
        out = subprocess.check_output(["git", "tag", "-l"], text=True, stderr=subprocess.DEVNULL)
        pat = re.compile(tag_pattern)
        tags = [t.strip() for t in out.splitlines() if pat.match(t.strip())]
    except Exception:
        tags = []

    def parse_ver(v):
        return [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", v)]

    tags.sort(key=parse_ver, reverse=True)
    versions = [doc_version] + [t for t in tags if t != doc_version]
    return versions


def _get_static_asset_version(srcdir: str | Path) -> str:
    """Compute a short deterministic hash of CSS and JS assets for cache busting."""
    static_dir = Path(srcdir).resolve() / "_static"
    hasher = hashlib.sha256()
    for folder in ("css", "js"):
        target_dir = static_dir / folder
        if not target_dir.is_dir():
            continue
        for asset in sorted(target_dir.glob("*")):
            if asset.is_file():
                hasher.update(asset.name.encode("utf-8"))
                hasher.update(asset.read_bytes())
    return hasher.hexdigest()[:10]


def setup(app) -> Dict[str, Any]:
    """
    Sphinx extension entrypoint. Connects context injectors and page hooks.
    """

    def on_html_page_context(app, pagename, templatename, context, doctree):
        context["modules"] = build_modules_context(app.srcdir)

        releases = get_whats_new_from_git(app, "en")
        releases_nl = get_whats_new_from_git(app, "nl")
        doc_version = getattr(app.config, "version", "18.0")
        context["available_doc_versions"] = get_available_doc_versions(app)
        context["whats_new_releases"] = releases
        context["whats_new_releases_nl"] = releases_nl

        if pagename in ("docs/whats-new", "whats-new"):
            context["active_release_version"] = doc_version

        # In sphinx-multiversion, smv_current_version is set ('main', '0.1', '0.2')
        # In single-version builds, fallback to 'HEAD'
        target_ref = getattr(app.config, "smv_current_version", None) or "HEAD"
        git_dates = get_git_file_dates_for_ref(target_ref)

        page_date = None
        if hasattr(app.env, "doc2path"):
            try:
                doc_path = Path(app.env.doc2path(pagename)).resolve()
                srcdir = Path(app.srcdir).resolve()
                rel_path = doc_path.relative_to(srcdir).as_posix()
                page_date = git_dates.get(rel_path)
            except Exception:
                pass

        # If not found in git (e.g. new uncommitted file), fall back to file mtime
        if not page_date and hasattr(app.env, "doc2path"):
            try:
                doc_path = Path(app.env.doc2path(pagename)).resolve()
                if doc_path.exists():
                    mtime = doc_path.stat().st_mtime
                    page_date = datetime.fromtimestamp(mtime).strftime("%B %d, %Y")
            except Exception:
                pass

        context["page_last_updated"] = page_date
        context["last_updated"] = page_date

        # Dynamically inject the Release/Feature badge pill under the primary H1
        # on all module documentation pages without requiring HTML in markdown source files.
        module_name = None
        parts = pagename.split("/")
        if len(parts) >= 2 and parts[0] == "docs":
            mod_key = parts[1]
            if mod_key in MODULE_REGISTRY:
                module_name = MODULE_REGISTRY[mod_key]["display_name"]
        elif parts[0] in MODULE_REGISTRY:
            module_name = MODULE_REGISTRY[parts[0]]["display_name"]

        if module_name and "body" in context and context["body"]:
            smv_ver = getattr(app.config, "smv_current_version", None)
            if smv_ver and smv_ver not in ("HEAD", "main"):
                release_ver = smv_ver
            else:
                release_ver = getattr(app.config, "release", None) or getattr(app.config, "version", "18.0")
            context["module_feature_name"] = module_name
            context["active_version"] = release_ver
            if "small-pill" not in context["body"] and "</h1>" in context["body"]:
                pill_html = (
                    f'\n<p><span class="small-pill pill-yellow">'
                    f'<span class="pill-dot"></span>'
                    f'<strong>Release/Feature:</strong> CURQ {release_ver} · {module_name}'
                    f'</span></p>'
                )
                context["body"] = re.sub(r"(</h1>)", r"\1" + pill_html, context["body"], count=1)

        body_html = context.get("body") or ""
        has_math = bool(re.search(r'class="[^"]*\bmath\b', body_html))
        if not has_math and doctree is not None:
            has_math = bool(
                next(doctree.findall(nodes.math), None)
                or next(doctree.findall(nodes.math_block), None)
            )
        context["page_has_math"] = has_math
        context["page_has_images"] = "<img" in body_html
        context["asset_version"] = _get_static_asset_version(app.srcdir)

    app.connect("html-page-context", on_html_page_context)

    return {
        "version": "1.0",
        "parallel_read_safe": True,
        "parallel_write_safe": True,
    }
