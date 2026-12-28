"""Export the OpenAPI schema without starting a server."""

import argparse
import json
import sys
from pathlib import Path

from .api.app import app


def main() -> None:
    """Write the schema to a file or check that the file is up to date."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()

    schema = json.dumps(app.openapi(), indent=2) + "\n"
    if not args.check:
        args.path.write_text(schema, encoding="utf-8")
    elif not args.path.exists() or args.path.read_text(encoding="utf-8") != schema:
        sys.exit(f"{args.path} is out of date, run `just generate-client`.")


if __name__ == "__main__":
    main()
