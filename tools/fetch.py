"""Download wikitext for every page using the given infobox templates, plus gift categories."""
import json, sys, time, urllib.parse, urllib.request
API = "https://coralisland.fandom.com/api.php"
UA = "Mozilla/5.0 (X11; Linux x86_64) wiki-reader"
OUT = sys.argv[1]
def get(**p):
    p.update(format="json", formatversion="2")
    req = urllib.request.Request(API + "?" + urllib.parse.urlencode(p), headers={"User-Agent": UA})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=60) as r: return json.load(r)
        except Exception as e:
            print("retry", e, file=sys.stderr); time.sleep(3 * (attempt + 1))
    raise SystemExit("failed")
def all_list(key, **p):
    out, cont = [], {}
    while True:
        d = get(**p, **cont); out += d["query"][key]
        if "continue" not in d: return out
        cont = d["continue"]; time.sleep(0.3)
def contents(titles):
    res = {}
    for i in range(0, len(titles), 40):
        d = get(action="query", prop="revisions", rvprop="content", rvslots="main", titles="|".join(titles[i:i+40]))
        for p in d["query"]["pages"]:
            if "revisions" in p: res[p["title"]] = p["revisions"][0]["slots"]["main"]["content"]
        time.sleep(0.3)
    return res
pages = {}
for tpl in ["Infobox character", "Infobox crop", "Infobox fish", "Infobox bug", "Infobox food"]:
    titles = [x["title"] for x in all_list("embeddedin", action="query", list="embeddedin", eititle="Template:" + tpl, einamespace=0, eilimit=500)]
    print(tpl, len(titles), file=sys.stderr)
    pages[tpl] = contents(titles)
pages["Lake Temple"] = contents(["Lake Temple"])
cats = all_list("allcategories", action="query", list="allcategories", aclimit=500, acprefix="Loved gift by ") + \
       all_list("allcategories", action="query", list="allcategories", aclimit=500, acprefix="Liked gift by ") + \
       all_list("allcategories", action="query", list="allcategories", aclimit=500, acprefix="Hated gift by ") + \
       all_list("allcategories", action="query", list="allcategories", aclimit=500, acprefix="Disliked gift by ")
gifts = {}
for c in cats:
    name = c["category"] if isinstance(c, dict) and "category" in c else c.get("*") or c.get("title")
    mem = all_list("categorymembers", action="query", list="categorymembers", cmtitle="Category:" + name, cmnamespace=0, cmlimit=500)
    gifts[name] = [m["title"] for m in mem]; time.sleep(0.2)
print("gift categories", len(gifts), file=sys.stderr)
json.dump({"pages": pages, "gifts": gifts}, open(OUT, "w"))
