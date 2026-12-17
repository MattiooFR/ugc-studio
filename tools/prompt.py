"""Assemble a Studio UGC prompt from named fields, entirely offline."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FIELDS = re.compile(r"\[([A-Z0-9_]+)\]")


def assemble(scene, changes):
    values = dict(scene["fields"])
    for change in changes:
        key, split, value = change.partition("=")
        key = key.strip().upper()
        if not split or key not in values or not value.strip() or FIELDS.search(value):
            raise ValueError(f"Use KEY=value. Available fields: {', '.join(values)}")
        values[key] = value.strip()
    return FIELDS.sub(lambda m: values[m[1]], scene["template"])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id", nargs="?", type=int, help="Scene number (1–64)")
    parser.add_argument("--lang", choices=["fr", "en"], default="fr")
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--list", action="store_true", help="Print the catalogue")
    modes.add_argument("--fields", action="store_true", help="Print editable fields")
    modes.add_argument("--template", action="store_true", help="Show the empty template")
    modes.add_argument("--set", action="append", default=[], metavar="KEY=value")
    args = parser.parse_args()
    data = json.loads((ROOT / "data/prompts.json").read_text(encoding="utf-8"))
    if args.list:
        for row in data:
            info = row["copy"][args.lang]
            print(row["id"], info["category"], info["title"], sep=" · ")
        return
    if args.id is None or not 1 <= args.id <= len(data):
        parser.error("Choose a scene from 1 to 64 or use --list.")
    scene = next(r for r in data if int(r["id"]) == args.id)["copy"][args.lang]
    if args.fields:
        print(json.dumps(scene["fields"], ensure_ascii=False, indent=2))
    elif args.template:
        print(scene["template"])
    else:
        try:
            print(assemble(scene, args.set))
        except ValueError as exc:
            parser.error(str(exc))


if __name__ == "__main__":
    main()
