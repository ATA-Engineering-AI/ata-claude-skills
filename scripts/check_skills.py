"""Checks every skill in the repo so a broken edit is caught right away.

Run locally:  python scripts/check_skills.py
GitHub runs it automatically on every change (see .github/workflows/check-skills.yml).
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
errors = []

# 1. The marketplace file must be valid JSON and point at real plugin folders.
market_file = ROOT / ".claude-plugin" / "marketplace.json"
try:
    market = json.loads(market_file.read_text(encoding="utf-8"))
except Exception as exc:
    sys.exit(f"ERROR  .claude-plugin/marketplace.json is not valid JSON: {exc}")

for plugin in market.get("plugins", []):
    folder = ROOT / plugin["source"]
    if not (folder / ".claude-plugin" / "plugin.json").is_file():
        errors.append(f"plugin '{plugin['name']}': missing {plugin['source']}/.claude-plugin/plugin.json")
        continue
    try:
        json.loads((folder / ".claude-plugin" / "plugin.json").read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"plugin '{plugin['name']}': plugin.json is not valid JSON: {exc}")

    # 2. Every skill folder needs a SKILL.md with a name and a description.
    skills_dir = folder / "skills"
    for skill in sorted(p for p in skills_dir.iterdir() if p.is_dir()):
        md = skill / "SKILL.md"
        rel = md.relative_to(ROOT)
        if not md.is_file():
            errors.append(f"{skill.relative_to(ROOT)}: missing SKILL.md")
            continue
        text = md.read_text(encoding="utf-8")
        m = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
        if not m:
            errors.append(f"{rel}: must start with a --- header block --- (name + description)")
            continue
        header = m.group(1)
        name = re.search(r"^name:\s*[\"']?([^\"'\n]+)", header, re.M)
        desc = re.search(r"^description:\s*(.+)", header, re.M)
        if not name:
            errors.append(f"{rel}: header has no 'name:'")
        elif name.group(1).strip() != skill.name:
            errors.append(f"{rel}: name '{name.group(1).strip()}' must match folder name '{skill.name}'")
        if not desc or len(desc.group(1).strip(" \"'")) < 20:
            errors.append(f"{rel}: header needs a real 'description:' (it decides when Claude uses the skill)")
        elif len(desc.group(1)) > 1024:
            errors.append(f"{rel}: description is longer than 1024 characters")
        if len(text.splitlines()) < 5:
            errors.append(f"{rel}: looks empty")
        print(f"ok     {rel}")

if errors:
    print()
    for e in errors:
        print("ERROR ", e)
    sys.exit(1)
print("\nAll skills look good.")
