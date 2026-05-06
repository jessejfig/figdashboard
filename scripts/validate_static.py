from html.parser import HTMLParser
from pathlib import Path
import sys
from urllib.parse import urlparse


ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"


class AssetParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.scripts = []
        self.stylesheets = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if "id" in attributes:
            self.ids.append(attributes["id"])
        if tag == "script" and attributes.get("src"):
            self.scripts.append(attributes["src"])
        if tag == "link" and attributes.get("rel") == "stylesheet" and attributes.get("href"):
            self.stylesheets.append(attributes["href"])


def fail(message):
    print(f"validate_static.py: {message}", file=sys.stderr)
    sys.exit(1)


def read_text(path):
    if not path.exists():
        fail(f"missing required file: {path.relative_to(ROOT)}")
    return path.read_text(encoding="utf-8")


def is_local_asset(asset):
    parsed = urlparse(asset)
    return not parsed.scheme and not parsed.netloc


def main():
    html = read_text(INDEX)
    parser = AssetParser()
    parser.feed(html)

    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    if duplicates:
        fail(f"duplicate HTML ids: {', '.join(duplicates)}")

    for asset in [*parser.scripts, *parser.stylesheets]:
        if not is_local_asset(asset):
            continue
        asset_path = ROOT / asset
        if not asset_path.exists():
            fail(f"referenced asset does not exist: {asset}")

    app_js = read_text(ROOT / "app.js")
    styles = read_text(ROOT / "styles.css")

    required_js_markers = [
        "localStorage",
        "renderWeeklyReview",
        "renderBrandTracker",
        "getScoreBreakdown",
        "velvetstarCreatorOutreach",
        "tattyAffiliateOutreach",
    ]
    missing_markers = [marker for marker in required_js_markers if marker not in app_js]
    if missing_markers:
        fail(f"missing expected dashboard logic markers: {', '.join(missing_markers)}")

    required_css_markers = [".score-orb", ".metric-card", ".brand-card", ".progress-track"]
    missing_css = [marker for marker in required_css_markers if marker not in styles]
    if missing_css:
        fail(f"missing expected dashboard style markers: {', '.join(missing_css)}")

    print("Static dashboard validation passed.")


if __name__ == "__main__":
    main()
