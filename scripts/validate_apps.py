from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
PAGES = [
    ROOT / "apps" / "index.html",
    ROOT / "apps" / "applytrack" / "index.html",
    ROOT / "apps" / "openledger" / "index.html",
    ROOT / "apps" / "pulsecheck" / "index.html",
]

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.has_title = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self.has_title = True
        for key in ("href", "src"):
            value = attrs.get(key, "")
            if value and not value.startswith(("http://", "https://", "mailto:", "#", "data:")):
                self.links.append(value)

errors = []
for page in PAGES:
    if not page.is_file():
        errors.append(f"Missing page: {page.relative_to(ROOT)}")
        continue
    source = page.read_text(encoding="utf-8")
    parser = Links()
    parser.feed(source)
    if "<!doctype html>" not in source.lower():
        errors.append(f"Missing HTML doctype: {page.relative_to(ROOT)}")
    if "<html" not in source.lower() or "</html>" not in source.lower():
        errors.append(f"Incomplete HTML document: {page.relative_to(ROOT)}")
    if "<title>" not in source.lower():
        errors.append(f"Missing page title: {page.relative_to(ROOT)}")
    for link in parser.links:
        target = (page.parent / link.split("#", 1)[0].split("?", 1)[0]).resolve()
        if not target.exists():
            errors.append(f"Broken local reference in {page.relative_to(ROOT)}: {link}")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors))
    sys.exit(1)
print(f"Validated {len(PAGES)} HTML pages and their local references.")
