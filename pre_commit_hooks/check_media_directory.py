"""Ensure documentation images live in a module media/ (or media/<lang>/) directory."""

import argparse
from pathlib import Path


def check_media_directory(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "filenames",
        nargs="*",
        help="Filenames pre-commit believes are changed.",
    )
    args = parser.parse_args(argv)

    exit_code = 0
    exts = (".png", ".jpg", ".jpeg")
    for filename in args.filenames:
        if not filename.lower().endswith(exts):
            continue
        parts = Path(filename).parent.parts
        in_media = bool(parts and (parts[-1] == "media" or (len(parts) >= 2 and parts[-2] == "media")))
        if not in_media:
            print(f"Image '{filename}' is not in a 'media/' (or 'media/<lang>/') directory.")
            exit_code = 1

    return exit_code


if __name__ == "__main__":
    raise SystemExit(check_media_directory())
