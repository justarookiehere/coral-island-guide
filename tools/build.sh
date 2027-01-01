#!/bin/sh
# Rebuild data.js from the Coral Island wiki: ./tools/build.sh
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
python3 -I tools/fetch.py "$tmp/wiki.json"
python3 -I tools/parse.py "$tmp/wiki.json" "$tmp/data.json"
python3 -I - "$tmp/data.json" data.js <<'PY'
import json, sys, datetime
d = json.load(open(sys.argv[1]))
d["villagers"] = [v for v in d["villagers"] if v["type"] in ("Townie", "Merfolk")]
for v in d["villagers"]: v.pop("page", None)
d["meta"] = {"source": "Coral Island Wiki (coralisland.fandom.com), CC BY-SA", "built": datetime.date.today().isoformat()}
open(sys.argv[2], "w").write("window.CI=" + json.dumps(d, ensure_ascii=False, separators=(",", ":")) + ";\n")
PY
rm -rf "$tmp"
echo "data.js rebuilt"
