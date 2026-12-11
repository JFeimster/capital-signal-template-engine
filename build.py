"""Build the embedded asset registry and optional standalone browser distribution."""
import argparse
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def text(path):
    return (ROOT / path).read_text(encoding="utf-8")


def registry_source():
    reg = json.loads(text("registry.json"))
    for asset in reg["assets"]:
        p = (ROOT / asset["path"]).resolve()
        if not p.is_relative_to(ROOT / "assets") or p.suffix.lower() not in (".png", ".webp"):
            raise ValueError("Invalid registry asset: " + asset["path"])
        mime = "png" if p.suffix.lower() == ".png" else "webp"
        asset["data"] = "data:image/" + mime + ";base64," + base64.b64encode(p.read_bytes()).decode("ascii")
    return "window.CS_REGISTRY=" + json.dumps(reg, separators=(",", ":")) + ";"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if the embedded registry is stale; write nothing.")
    args = parser.parse_args()
    source = registry_source()
    dest = ROOT / "registry.js"
    if args.check:
        if not dest.is_file() or dest.read_bytes() != source.encode("utf-8"):
            parser.exit(1, "Embedded registry is stale. Run python build.py and commit registry.js with its source assets.\n")
        print("Embedded registry matches registry.json and every registered asset.")
        return
    dest.write_bytes(source.encode("utf-8"))
    page = text("index.html").replace('<link rel="stylesheet" href="style.css">', "<style>" + text("style.css") + "</style>")
    for name in ("registry.js", "app.js", "content-campaign.js", "campaign.js"):
        page = page.replace('<script src="' + name + '"></script>', "<script>" + text(name) + "</script>")
    (ROOT / "standalone.html").write_bytes(page.encode("utf-8"))
    print("Rebuilt registry.js and standalone.html")


if __name__ == "__main__":
    main()
