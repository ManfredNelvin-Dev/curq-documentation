import functools
import re
import sys
from pathlib import Path
from typing import Any, Dict, List

# Ensure parent directory is in sys.path to import module_registry
root_dir = Path(__file__).resolve().parent.parent
if str(root_dir) not in sys.path:
    sys.path.insert(0, str(root_dir))

from module_registry import MODULE_REGISTRY  # noqa: E402

# Pre-compiled regex for stripping numeric prefixes from filenames
LEADING_NUMBER_RE = re.compile(r"^\d+[-\s]+")

# Standard Diátaxis module categories in canonical display order
STANDARD_CATEGORIES = [
    ("getting-started", "Getting Started"),
    ("configurations", "Configurations"),
    ("task-guides", "Task Guides"),
    ("settings-and-fields", "Settings and Fields"),
    ("core-concepts", "Core Concepts"),
]


def format_page_label(stem: str) -> str:
    """Convert a markdown file stem into a polished display label."""
    cleaned = LEADING_NUMBER_RE.sub("", stem.replace("-", " ").replace("_", " ")).strip()
    return " ".join(
        w if w.isupper() else w.capitalize()
        for w in cleaned.split()
    )


@functools.lru_cache(maxsize=16)
def _cached_build_modules_context(base_dir_str: str) -> List[Dict[str, Any]]:
    """
    Scan docs/ based on standard Diátaxis module structure and cache results.
    """
    base_dir = Path(base_dir_str)
    doc_root = base_dir / "docs"
    modules = []

    for folder_name, meta in MODULE_REGISTRY.items():
        candidates = (
            folder_name,
            folder_name.lower().replace(" ", "-"),
            meta.get("display_name", ""),
            folder_name.replace(" ", ""),
        )
        folder_path = next(
            (doc_root / name for name in candidates if name and (doc_root / name).is_dir()),
            doc_root / folder_name,
        )

        pages = []
        if folder_path.is_dir():
            # 1. Standard Diátaxis categories in strict display order
            for cat_slug, cat_display in STANDARD_CATEGORIES:
                cat_dir = folder_path / cat_slug
                if cat_dir.is_dir():
                    for md_file in sorted(cat_dir.glob("*.md")):
                        pages.append({
                            "label": format_page_label(md_file.stem),
                            "page_path": md_file.relative_to(base_dir).with_suffix("").as_posix(),
                            "category": cat_display,
                        })

            # 2. Standalone root-level pages (for single-page modules like General Settings)
            for md_file in sorted(folder_path.glob("*.md")):
                if md_file.name.lower() == "faq.md":
                    continue
                pages.append({
                    "label": format_page_label(md_file.stem),
                    "page_path": md_file.relative_to(base_dir).with_suffix("").as_posix(),
                    "category": "",
                })

            # 3. Module FAQ (placed at bottom of submenu)
            faq_file = folder_path / "faq.md"
            if faq_file.is_file():
                pages.append({
                    "label": "FAQ",
                    "page_path": faq_file.relative_to(base_dir).with_suffix("").as_posix(),
                    "category": "",
                })

        modules.append({
            "folder": folder_path.name if folder_path.is_dir() else folder_name,
            "display_name": meta["display_name"],
            "icon": meta["icon"],
            "description": meta["description"],
            "sidebar_key": meta["sidebar_key"],
            "pages": pages,
            "has_docs": bool(pages),
            "is_single_page": len(pages) == 1 and not pages[0]["category"],
        })

    modules.sort(key=lambda module: module["display_name"].lower())
    return modules


def build_modules_context(sourcedir: str | Path | None = None) -> List[Dict[str, Any]]:
    """
    Scan the docs/ directory and build module metadata
    dictionaries for use in Sphinx HTML templates.
    """
    base_dir = root_dir if sourcedir is None else Path(sourcedir).resolve()
    return _cached_build_modules_context(str(base_dir))


def append_sidebar_strings_to_pot(pot_path: str | Path, sourcedir: str | Path | None = None) -> int:
    """
    Merge dynamic module names, descriptions, category headers, and sidebar page labels
    into Sphinx's generated sphinx.pot so sphinx-intl / gettext can translate them.
    """
    from babel.messages import pofile

    pot_file = Path(pot_path)
    if not pot_file.is_file():
        return 0

    with pot_file.open("rb") as f:
        catalog = pofile.read_po(f)

    entries: Dict[str, List[tuple[str, int]]] = {}
    for _, cat_display in STANDARD_CATEGORIES:
        entries.setdefault(cat_display, []).append(("_ext/modules_context.py", 18))

    for mod in build_modules_context(sourcedir):
        entries.setdefault(mod["display_name"], []).append(("module_registry.py", 1))
        entries.setdefault(mod["description"], []).append(("module_registry.py", 1))
        for page in mod["pages"]:
            entries.setdefault(page["label"], []).append((f"{page['page_path']}.md", 1))

    added = 0
    for msg_id, locs in entries.items():
        if not msg_id:
            continue
        existing = catalog.get(msg_id)
        if existing is None:
            catalog.add(msg_id, "", locations=locs)
            added += 1

    with pot_file.open("wb") as f:
        pofile.write_po(f, catalog, width=79)

    return added


if __name__ == "__main__":
    pot_arg = sys.argv[1] if len(sys.argv) > 1 else "_build/gettext/sphinx.pot"
    src_arg = sys.argv[2] if len(sys.argv) > 2 else "."
    count = append_sidebar_strings_to_pot(pot_arg, src_arg)
    print(f"[✓] Added {count} dynamic sidebar/module strings to {pot_arg}")
