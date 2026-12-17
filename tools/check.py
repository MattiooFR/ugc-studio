"""Check the public prompt data and self-hosted files with Python 3.9+."""
import csv
import json
import re
from collections import Counter
from zipfile import ZipFile
from prompt import ROOT, FIELDS, assemble

data = json.loads((ROOT / "data/prompts.json").read_text(encoding="utf-8"))
script = (ROOT / "assets/catalogue.js").read_text(encoding="utf-8").strip()
assert script.startswith("window.UGC_DATA=") and script.endswith(";")
assert data == json.loads(script.split("=", 1)[1][:-1])
assert [r["id"] for r in data] == [f"{n:02}" for n in range(1, 65)]
assert list(Counter(r["category"] for r in data).values()) == [8] * 8
assert len({r["copy"]["fr"]["prompt"] for r in data}) == 64
assert len({r["copy"]["en"]["prompt"] for r in data}) == 64
total = 0
for item in data:
    key = item["id"]
    assert (ROOT / f"assets/stills/{key}.jpg").stat().st_size > 1000
    for lang in ("fr", "en"):
        s = item["copy"][lang]
        assert 6 <= len(s["fields"]) <= 8
        assert set(FIELDS.findall(s["template"])) == set(s["fields"])
        assert assemble(s, []) == s["prompt"]
        assert not FIELDS.search(s["prompt"])
        for field in s["fields"]:
            assert "TEST_VALUE" in assemble(s, [field + "=TEST_VALUE"])
    for lang in item["audio"]:
        total += 1
        f = key + "-" + lang
        with (ROOT / f"assets/video/{f}.mp4").open("rb") as movie:
            assert movie.read(8)[4:] == b"ftyp"
        sub = (ROOT / f"assets/captions/{f}.vtt").read_text(encoding="utf-8")
        assert sub.startswith("WEBVTT") and "-->" in sub
        last = 0
        for a, z in re.findall(r"00:00:([0-9.]+) --> 00:00:([0-9.]+)", sub):
            assert last <= float(a) < float(z) <= 10
            last = float(z)
        assert last
assert total == 69
with ZipFile(ROOT / "assets/studio-ugc-textes.zip") as z:
    assert z.testzip() is None
    assert {n.split("/",1)[1] for n in z.namelist()} == {
        "fr/prompts.csv", "en/prompts.csv", "fr/prompts.md", "en/prompts.md", "data/prompts.json"
    }
    for lang in ["fr", "en"]:
        with (ROOT / lang / "prompts.csv").open(encoding="utf-8-sig",newline="") as file:
            rows = list(csv.reader(file))
        assert len(rows) == 65
        for row, scene in zip(rows[1:], data):
            assert row[0] == scene["id"]
            assert row[8:10] == [scene["copy"][lang]["template"], scene["copy"][lang]["prompt"]]
print("OK · 64 scenes · 128 prompts · 69 videos and caption tracks · 8 categories")
