import os
import sys
from pathlib import Path

# Add project root and local extensions to sys.path
sys.path.insert(0, os.path.abspath("."))
sys.path.insert(0, str(Path(__file__).resolve().parent))

from _ext import (  # noqa: E402
    build_modules_context,
    setup as _ext_setup,
)

# ---------------------------------------------------------
# Project information
# ---------------------------------------------------------

project = "CURQ Documentation"
copyright = "2026, CIT Services"
author = "CIT Services"

version = "18.0"
release = "18.0"

# ---------------------------------------------------------
# Sphinx extensions
# ---------------------------------------------------------

extensions = [
    "myst_parser",
    "sphinx_multiversion",
    "sphinx.ext.mathjax",
    "sphinxcontrib.mermaid",
    "sphinx_design",
]

# Allow ```mermaid code blocks to be parsed directly as mermaid directives
myst_fence_as_directive = ["mermaid"]
mermaid_version = "11.12.1"
mermaid_width = "100%"
mermaid_height = "auto"
mermaid_light_theme = "base"
mermaid_init_config = {
    "startOnLoad": False,
    "theme": "base",
    "themeVariables": {
        "fontFamily": "Inter, system-ui, -apple-system, sans-serif",
        "fontSize": "13px",
        "primaryColor": "#fff6d6",
        "primaryTextColor": "#16345f",
        "primaryBorderColor": "#ffbf3d",
        "lineColor": "#16345f",
        "secondaryColor": "#ffbf3d",
        "tertiaryColor": "#ffffff",
        "clusterBkg": "#fffdf5",
        "clusterBorder": "#ffd875",
        "edgeLabelBackground": "#ffffff",
        "mainBkg": "#fff6d6",
        "nodeBorder": "#ffbf3d",
        "nodeTextColor": "#16345f",
    },
}

myst_enable_extensions = [
    "colon_fence",
    "dollarmath",
    "amsmath",
]
myst_heading_anchors = 3

# ---------------------------------------------------------
# Sphinx Multi-Version configuration
# ---------------------------------------------------------

smv_tag_whitelist = os.getenv("SMV_TAG_WHITELIST", r"^v?\d+(\.\d+)*$")
smv_branch_whitelist = os.getenv("SMV_BRANCH_WHITELIST", r"^$")
smv_remote_whitelist = None
smv_released_pattern = r"^tags/.*$"
smv_outputdir_format = "{ref.name}"
smv_prefer_remote_refs = False


def _get_latest_git_tag() -> str:
    """Dynamically determine the latest release tag matching smv_tag_whitelist."""
    try:
        import subprocess
        import re
        repo_dir = Path(__file__).resolve().parent
        out = subprocess.check_output(
            ["git", "tag", "-l", "--sort=-v:refname"],
            cwd=repo_dir,
            text=True,
            stderr=subprocess.DEVNULL,
        )
        pat = re.compile(smv_tag_whitelist)
        for tag in out.splitlines():
            tag = tag.strip()
            if pat.match(tag):
                return tag
    except Exception:
        pass
    return ""


smv_latest_version = os.getenv("SMV_LATEST_VERSION") or _get_latest_git_tag() or ""

# ---------------------------------------------------------
# Paths and exclusions
# ---------------------------------------------------------

templates_path = ["_templates"]

exclude_patterns = [
    "_build",
    "Thumbs.db",
    ".DS_Store",
    "docs/README.md",
    "README.md",
    ".venv",
    "docs/popular_articles.md",
    "docs/landing_faq.md",
]

# ---------------------------------------------------------
# Language and translations
# ---------------------------------------------------------

language = "en"

locale_dirs = ["locale/"]
gettext_compact = False
gettext_uuid = True
figure_language_filename = "{path}{language}/{basename}{ext}"

# ---------------------------------------------------------
# HTML configuration
# ---------------------------------------------------------

html_theme = "basic"

html_static_path = ["_static"]
html_favicon = "_static/images/curq-favicon.png"
html_last_updated_fmt = "%B %d, %Y"

html_css_files = []

source_suffix = {
    ".rst": "restructuredtext",
    ".md": "markdown",
}

# ---------------------------------------------------------
# HTML Context & Standalone Pages
# ---------------------------------------------------------

html_context = {
    "modules": build_modules_context(),
    "current_version": version,
    "current_version_code": version,
    "supported_languages": [
        {"code": "en", "name": "English"},
        {"code": "nl", "name": "Dutch"},
    ],
    "default_language": "en",
}

html_additional_pages = {
    "404": "404.html",
    "docs/about-curq": "about_curq.html",
    "docs/support": "support.html",
    "docs/whats-new": "whats_new.html",
}

# ---------------------------------------------------------
# Sphinx Setup Hook
# ---------------------------------------------------------


def setup(app):
    """Delegate extension setup and context hooks to _ext package."""
    return _ext_setup(app)
