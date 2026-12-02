"""Enforce consistent capitalization for configured brand names in docs and PO files."""

import argparse
import re


def check_brand_names(argv=None):
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "-b",
        "--brand-names",
        help="Comma-separated list of correct brand names",
    )
    parser.add_argument(
        "filenames",
        nargs="*",
        help="Filenames pre-commit believes are changed.",
    )
    args = parser.parse_args(argv)

    brand_names = (
        [b.strip() for b in args.brand_names.split(",") if b.strip()]
        if args.brand_names
        else []
    )
    patterns = {
        brand: re.compile(
            rf"(?<![/.\w-])\b{re.escape(brand)}\b(?![.\w-])",
            re.IGNORECASE,
        )
        for brand in brand_names
    }

    exit_code = 0
    exts = (".rst", ".md", ".po")
    for filename in args.filenames:
        if not filename.endswith(exts):
            continue

        with open(filename, encoding="utf-8") as fh:
            for line_num, content in enumerate(fh, 1):
                for brand_name, pattern in patterns.items():
                    for match in pattern.finditer(content):
                        if match.group(0) == brand_name:
                            continue
                        print(
                            f"Error: {filename}, line {line_num}, at {match.start()}: "
                            f"Brand '{match.group(0)}' should be capitalized as '{brand_name}'."
                        )
                        exit_code = 1
    return exit_code


if __name__ == "__main__":
    raise SystemExit(check_brand_names())
