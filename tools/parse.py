import json, re, sys
raw = json.load(open(sys.argv[1])); OUT = sys.argv[2]

def find_template(text, name):
    """Return the inner text of the first {{name ...}} (brace-matched), or None."""
    m = re.search(r"\{\{\s*" + re.escape(name).replace(r"\ ", r"[ _]") + r"\s*[|\n}]", text, re.I)
    if not m: return None
    i, depth = m.start(), 0
    while i < len(text):
        if text.startswith("{{", i): depth += 1; i += 2; continue
        if text.startswith("}}", i):
            depth -= 1; i += 2
            if depth == 0: return text[m.start() + 2:i - 2]
            continue
        i += 1
    return None

def all_templates(text, name):
    out, rest = [], text
    while True:
        t = find_template(rest, name)
        if t is None: return out
        out.append(t); rest = rest[rest.index(t) + len(t):]

def params(inner):
    parts, depth, cur, i = [], 0, "", 0
    while i < len(inner):
        two = inner[i:i+2]
        if two in ("{{", "[["): depth += 1; cur += two; i += 2; continue
        if two in ("}}", "]]"): depth -= 1; cur += two; i += 2; continue
        if inner[i] == "|" and depth == 0: parts.append(cur); cur = ""; i += 1; continue
        cur += inner[i]; i += 1
    parts.append(cur)
    d = {}
    for p in parts[1:]:
        if "=" in p:
            k, v = p.split("=", 1); d[k.strip().lower()] = v.strip()
    return d

def clean(v):
    if not v: return ""
    v = re.sub(r"<!--.*?-->", "", v, flags=re.S)
    v = re.sub(r"<br\s*/?>", " • ", v, flags=re.I)
    v = re.sub(r"<[^>]+>", "", v)
    v = re.sub(r"\{\{\s*H\s*\|\s*(\d+)\s*\}\}", r"\1♥", v, flags=re.I)
    v = re.sub(r"\{\{\s*Mail\s*\|[^}]*\}\}", "(letter)", v, flags=re.I)
    for _ in range(3):
        v = re.sub(r"\{\{\s*(?:NPC|Icon|Point|Badge|Link label|Season|Item)\s*\|\s*([^|}]+)[^}]*\}\}", r"\1", v, flags=re.I)
    v = re.sub(r"\{\{[^{}]*\}\}", "", v)
    v = re.sub(r"\[\[(?:File|Image):[^\]]*\]\]", "", v, flags=re.I)
    v = re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", v)
    v = re.sub(r"\[\[([^\]]*)\]\]", r"\1", v)
    v = re.sub(r"'''?", "", v)
    v = re.sub(r"\s+", " ", v).strip(" •;")
    return v

def num(v):
    m = re.search(r"-?\d+(?:\.\d+)?", clean(v) or "")
    return float(m.group()) if m else None

P = raw["pages"]; data = {}

# ---- villagers
vill = []
for t, txt in P["Infobox character"].items():
    ib = find_template(txt, "Infobox character")
    if not ib: continue
    p = params(ib)
    vill.append({"name": clean(p.get("name")) or t, "page": t, "birthday": clean(p.get("birthday")),
                 "occupation": clean(p.get("occupation")), "type": clean(p.get("type")),
                 "romance": p.get("romance", "").strip() in ("1", "yes", "true"),
                 "home": clean(p.get("residency")), "family": clean(p.get("family"))})
love, like, hate, dislike = {}, {}, {}, {}
for cat, items in raw["gifts"].items():
    m = re.match(r"(Loved|Liked|Hated|Disliked) gift by (.+)", cat)
    if m: {"Loved": love, "Liked": like, "Hated": hate, "Disliked": dislike}[m.group(1)][m.group(2)] = sorted(items)
for v in vill:
    v["loves"] = love.get(v["page"], love.get(v["name"], []))
    v["likes"] = like.get(v["page"], like.get(v["name"], []))
    v["hates"] = hate.get(v["page"], hate.get(v["name"], []))
    v["dislikes"] = dislike.get(v["page"], dislike.get(v["name"], []))
data["villagers"] = sorted(vill, key=lambda x: x["name"])

# ---- crops
crops = []
for t, txt in P["Infobox crop"].items():
    ib = find_template(txt, "Infobox crop")
    if not ib: continue
    p = params(ib)
    crops.append({"name": clean(p.get("title")) or t, "type": clean(p.get("type")), "season": clean(p.get("season")),
                  "seed": clean(p.get("seed")), "seed_price": num(p.get("seed_price")), "growth": num(p.get("growth")),
                  "regrowth": num(p.get("regrowth")), "sell": num(p.get("sell")), "rank": clean(p.get("rank"))})
data["crops"] = sorted(crops, key=lambda x: x["name"])

# ---- fish
fish = []
for t, txt in P["Infobox fish"].items():
    ib = find_template(txt, "Infobox fish")
    if not ib: continue
    p = params(ib)
    seasons = [s for s in ("spring", "summer", "fall", "winter") if "✓" in p.get(s, "")]
    fish.append({"name": t, "location": clean(p.get("location")), "season": " • ".join(s.title() for s in seasons) or clean(p.get("season")),
                 "weather": clean(p.get("weather")), "time": clean(p.get("time")), "sell": num(p.get("sell")),
                 "rarity": clean(p.get("rarity")), "difficulty": clean(p.get("difficulty")), "size": clean(p.get("size"))})
data["fish"] = sorted(fish, key=lambda x: x["name"])

# ---- insects & critters
bugs = []
for t, txt in P["Infobox bug"].items():
    ib = find_template(txt, "Infobox bug")
    if not ib: continue
    p = params(ib)
    bugs.append({"name": t, "type": clean(p.get("type")) or "Insect", "location": clean(p.get("location")),
                 "season": clean(p.get("season")), "weather": clean(p.get("weather")) or "Any", "time": clean(p.get("time")),
                 "sell": num(p.get("sell")), "rarity": clean(p.get("rarity")), "difficulty": clean(p.get("difficulty"))})
data["bugs"] = sorted(bugs, key=lambda x: x["name"])

# ---- recipes
rec = []
for t, txt in P["Infobox food"].items():
    ib = find_template(txt, "Infobox food")
    if not ib: continue
    p = params(ib); r = find_template(txt, "Recipe")
    rp = params(r) if r else {}
    if not rp.get("items"): continue
    rec.append({"name": t, "utensil": clean(rp.get("medium")), "ingredients": [clean(x) for x in rp["items"].split(";") if clean(x)],
                "recipe_from": clean(p.get("recipe_source")), "buff": clean(p.get("buff")),
                "health": num(p.get("health")), "energy": num(p.get("energy")), "sell": num(p.get("sell"))})
data["recipes"] = sorted(rec, key=lambda x: x["name"])

# ---- offerings
offs = []
for block in all_templates(P["Lake Temple"]["Lake Temple"], "Offering"):
    p = params(block); altar = clean(p.get("altar"))
    for n in range(1, 10):
        if f"{n}_name" not in p: continue
        items = []
        for it in p.get(f"{n}_items", "").split(";"):
            it = it.strip()
            if not it: continue
            m = re.match(r"([^*/]+)(?:\*(\d+))?(?:/(\d))?", it)
            q = {"1": "bronze+", "2": "silver+", "3": "gold+", "4": "osmium"}.get(m.group(3) or "", "")
            items.append({"item": m.group(1).strip(), "qty": int(m.group(2) or 1), "quality": q})
        offs.append({"altar": altar, "name": clean(p[f"{n}_name"]), "items": items, "reward": clean(p.get(f"{n}_reward", "")).replace("*", " ×")})
data["offerings"] = offs

json.dump(data, open(OUT, "w"), ensure_ascii=False, indent=0)
for k, v in data.items(): print(k, len(v))
