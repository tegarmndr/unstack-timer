#!/usr/bin/env python3
"""Build the site for GitHub Pages with cache-busted asset URLs.

GitHub Pages lets browsers cache every file for 10 minutes. After a deploy, a browser can then pair
the new index.html with an old CSS or JS file. This copies the app into an output folder and appends
?v=<hash of the file's contents> to every reference to a CSS, JS, font or image file, so a new index.html
always loads the files that belong to it. JS modules import each other with plain relative paths;
an import map in index.html points each of them at its versioned URL.

The repo itself stays free of version numbers; this only runs when deploying.

Usage: scripts/build-site.py <output dir>
"""

import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ["index.html", "favicon.svg", "link-preview.jpg", "LICENSE.md"]
DIRS = ["css", "fonts", "js"]


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:10]


def replace(path: Path, old: str, new: str) -> None:
    text = path.read_text()
    if text.count(old) != 1:
        sys.exit(f"build-site: expected exactly one {old!r} in {path.name}, found {text.count(old)}")
    path.write_text(text.replace(old, new))


def main(out: Path) -> None:
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    for name in FILES:
        shutil.copy2(ROOT / name, out / name)
    for name in DIRS:
        shutil.copytree(ROOT / name, out / name)

    v = lambda rel: f"{rel}?v={digest(out / rel)}"  # noqa: E731

    # Files referenced from other assets: stamp the referenced file first, then its referrer,
    # so each hash covers the final contents.
    for font in sorted((out / "fonts").glob("*.woff2")):
        replace(out / "css/tokens.css", f'url("../fonts/{font.name}")', f'url("../{v(f"fonts/{font.name}")}")')
    replace(out / "css/mini.css", '@import url("tokens.css");', f'@import url("{v("css/tokens.css")[4:]}");')
    replace(out / "js/mini.js", 'new URL("css/mini.css",', f'new URL("{v("css/mini.css")}",')
    replace(out / "js/cards.js", 'logo.src = "favicon.svg";', f'logo.src = "{v("favicon.svg")}";')

    # Every JS module, mapped to its versioned URL. Keys are resolved against the page, so
    # `import "./config.js"` inside js/ matches "./js/config.js" here.
    modules = sorted(p.relative_to(out).as_posix() for p in (out / "js").glob("*.js"))
    import_map = {"imports": {f"./{m}": f"./{v(m)}" for m in modules}}

    index = out / "index.html"
    for rel in ["css/tokens.css", "css/app.css"]:
        replace(index, f'<link rel="stylesheet" href="{rel}">', f'<link rel="stylesheet" href="{v(rel)}">')
    replace(index, '<link rel="preload" href="css/mini.css" as="style">',
            f'<link rel="preload" href="{v("css/mini.css")}" as="style">')
    replace(index, '<link rel="icon" type="image/svg+xml" href="favicon.svg">',
            f'<link rel="icon" type="image/svg+xml" href="{v("favicon.svg")}">')
    # A new image gets a new address, so apps that kept the old one fetch it again
    replace(index, 'unstuck/link-preview.jpg">', f'unstuck/{v("link-preview.jpg")}">')
    # Every <img src="favicon.svg"> (header logo, language dialog)
    text = index.read_text()
    if 'src="favicon.svg"' not in text:
        sys.exit("build-site: expected at least one img with src=\"favicon.svg\" in index.html")
    index.write_text(text.replace('src="favicon.svg"', f'src="{v("favicon.svg")}"'))
    replace(index, '<script type="module" src="js/main.js"></script>',
            f'<script type="module" src="{v("js/main.js")}"></script>')
    # The import map has to come before any module script.
    map_tag = f'<script type="importmap">\n{json.dumps(import_map, indent=2)}\n</script>\n'
    for i, font in enumerate(["fonts/inter-latin.woff2", "fonts/jetbrains-mono-latin.woff2"]):
        replace(index, f'<link rel="preload" href="{font}"', f'{"" if i else map_tag}<link rel="preload" href="{v(font)}"')

    leftovers = re.findall(r'(?:href|src)="((?:css|fonts|js)/[^"?]+|favicon\.svg)"', index.read_text())
    if leftovers:
        sys.exit(f"build-site: unversioned references left in index.html: {leftovers}")
    print(f"build-site: {len(modules)} modules and their assets stamped into {out}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]).resolve())
