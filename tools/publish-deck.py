#!/usr/bin/env python3
"""Turn an Obsidian Advanced Slides export into the hosted deck at themalegays/deck/.

Advanced Slides writes an index.html whose media paths are plain siblings, but it copies
none of that media into the export directory. A fresh export is therefore always missing
every image and the lighting-test video. It also leaves the page wired to Obsidian's own
preview window, which throws on each slide change in a real browser, and leaves the title
empty. This script fixes all three, so re-exporting the deck is one command.

    python3 tools/publish-deck.py \
        "../film-projects/export/The Male Gays - Pitch Deck" \
        ../film-projects

Re-running is safe: the destination is replaced wholesale and the patches are idempotent.
The script exits non-zero if the export references a file it cannot find, so a deck that
would ship with broken media fails here instead of on the site.
"""

import argparse
import re
import shutil
import sys
from pathlib import Path

DEST = Path(__file__).resolve().parent.parent / "themalegays" / "deck"

MEDIA_ATTRIBUTES = ("src", "href", "poster", "data-background-image", "data-background-video")
EXTERNAL_PREFIXES = ("http://", "https://", "data:", "app://", "#", "/")

HEAD = """    <!-- publish-deck: head -->
    <title>The Male Gays · Pitch Deck</title>
    <meta name="description" content="Pitch deck for The Male Gays, a short film by James Shockley." />
    <link rel="icon" href="/images/favicon.ico" sizes="any" />
    <meta property="og:title" content="The Male Gays · Pitch Deck" />
    <meta property="og:description" content="Pitch deck for The Male Gays, a short film by James Shockley." />
    <meta property="og:image" content="https://www.shockleyje.com/themalegays/deck/The%20Male%20Gays%20-%20Cover.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <!-- /publish-deck: head -->
"""

# Obsidian's preview listens on this origin. In a browser the deck is not framed, so every
# call throws "Invalid target origin" on each slide change. Only post when actually framed.
OBSIDIAN_POST = 'parent.postMessage(event.target.location.href, "app://obsidian.md");'
OBSIDIAN_POST_GUARDED = (
    'if (parent !== window) { parent.postMessage(event.target.location.href, "app://obsidian.md"); }'
)


def copy_export(export: Path) -> None:
    if DEST.exists():
        shutil.rmtree(DEST)
    shutil.copytree(export, DEST)


def referenced_paths(html: str) -> set[str]:
    refs: set[str] = set()
    for attribute in MEDIA_ATTRIBUTES:
        refs.update(re.findall(rf'{attribute}="([^"]+)"', html))
    local = set()
    for ref in refs:
        if ref.startswith(EXTERNAL_PREFIXES):
            continue
        local.add(ref[2:] if ref.startswith("./") else ref)
    return local


def copy_media(html: str, vault: Path) -> list[str]:
    """Copy every referenced file the export left behind. Returns the ones it could not find."""
    missing = []
    for ref in sorted(referenced_paths(html)):
        destination = DEST / ref
        if destination.exists():
            continue
        source = vault / Path(ref).name
        if source.exists():
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(source, destination)
        else:
            missing.append(ref)
    return missing


def patch_html(html: str) -> str:
    if "publish-deck: head" not in html:
        if "<title></title>" not in html:
            sys.exit("index.html has no empty <title> to replace; the export format changed.")
        html = html.replace("    <title></title>\n", HEAD, 1)
    return html.replace(OBSIDIAN_POST, OBSIDIAN_POST_GUARDED)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("export", type=Path, help="the Advanced Slides export directory")
    parser.add_argument("vault", type=Path, help="the film-projects vault holding the media")
    args = parser.parse_args()

    index = args.export / "index.html"
    if not index.is_file():
        return int(bool(sys.stderr.write(f"no index.html in {args.export}\n"))) or 1

    copy_export(args.export)
    published = DEST / "index.html"
    html = patch_html(published.read_text(encoding="utf-8"))
    published.write_text(html, encoding="utf-8")

    missing = copy_media(html, args.vault)
    if missing:
        print(f"{len(missing)} referenced files are not in {args.vault}:", file=sys.stderr)
        for ref in missing:
            print(f"  {ref}", file=sys.stderr)
        return 1

    print(f"published {len(referenced_paths(html))} referenced files to {DEST}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
