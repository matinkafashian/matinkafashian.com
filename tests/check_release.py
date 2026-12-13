"""Verify the static release and optionally serve its clean URLs locally."""
import json
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
BASE = "https://matinkafashian.com"


def load(name):
    return json.loads((ROOT / "engineering" / name).read_text(encoding="utf-8-sig"))


def check():
    groups = load("projects.json")
    evidence = load("evidence.json")
    routes = {"", "contact", *groups}
    sitemap = ElementTree.parse(SITE / "sitemap.xml")
    assert {node.text for node in sitemap.findall(".//{*}loc")} == {
        f"{BASE}/{route}" for route in routes
    }
    ids = set()
    for route in sorted(routes):
        page = (SITE / f"{route or 'index'}.html").read_text(encoding="utf-8")
        assert f'href="{BASE}/{route}"' in page and "noindex" not in page.lower(), route
        for project in groups.get(route, []):
            key = project["id"].removeprefix("project-")
            assert key not in ids and evidence[key].strip(), key
            assert project["repo"] in page, key
            ids.add(key)
    assert ids == set(evidence)
    print(f"PASS: {len(routes)} routes and {len(ids)} project records")


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        route = urlsplit(self.path).path
        if route in {"/contact", *("/" + key for key in load("projects.json"))}:
            self.path = route + ".html"
        super().do_GET()


if __name__ == "__main__":
    check()
    if "--serve" in sys.argv:
        print("Serving http://localhost:8000/")
        with ThreadingHTTPServer(("127.0.0.1", 8000), partial(Handler, directory=SITE)) as server:
            server.serve_forever()
