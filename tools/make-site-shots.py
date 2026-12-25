#!/usr/bin/env python3
"""Turn the app's plain screenshots into the site's pictures.

    python3 tools/make-site-shots.py --app <dir>            # the phone screens, every locale
    python3 tools/make-site-shots.py --app <dir> de fr      # just these site locales
    python3 tools/make-site-shots.py --app <dir> --only shot-recipes
    python3 tools/make-site-shots.py --watch <dir>          # the Apple Watch, every locale

--app reads <dir>/<site-locale>/<shot-…>.png, made in familyplanner-app by
`tool/site-shots.sh shots <dir> all` (the real app with the demo family, one
picture per name in APP_SHOTS), and writes
static/assets/img/shots/<site-locale>/<shot-…>.webp, 640 px wide.

--watch reads <dir>/<store-locale>/<1-up-next…>.png (familyplanner-app's
tool/watch-shots.sh, ../store-listings/watch-shots; 416 x 496) and lays each one
into Apple's own watch picture (WATCH_FRAME, "Product Bezels" from
developer.apple.com/design/resources). Apple's rules for that picture: use it as
it is, never tilt, crop, cover, recolour or shadow it, and never pass the empty
frame on. So only the finished picture is saved here; the frame file stays out
of this repo.

The output is **committed**: the build must succeed on a machine that has none
of the sources, so this script runs by hand when the captures change and never
as part of `npm run build`. A locale without captures falls back to shots/en/.

Pillow is the only dependency. This is Python rather than part of build.mjs
because Node's standard library has no image support and this repo has no npm
dependencies (see README). The names come out of site.config.mjs, so there is
one copy of each; if the regex stops matching, the script fails loudly.
"""

import argparse
import re
import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw
except ImportError:
    sys.exit("Pillow is missing.  pip3 install pillow")

# The simulator's capture has the phone's camera bar only now and then; every
# real phone and the films have it, so it is always drawn, where the captures
# that have it show it.
RAW_SIZE = (1320, 2868)
ISLAND = (472, 42, 847, 151)

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "site.config.mjs"
OUT = ROOT / "static" / "assets" / "img" / "shots"

SIZE = (640, 1391)     # IMAGE_SIZES['shot-']
QUALITY = 80           # webp
BUDGET = 45 * 1024     # per-file size budget
MIN_QUALITY = 65       # the fallback: a file over budget steps down to here, 5 at a time

WATCH_FRAME = (Path.home() / "Claude/Projects/Family Planner/watch-bezel-2026-12-15"
               / "Apple Watch S11 - 46mm - Aluminum Space Gray + Sport Band Anchor Blue.png")
WATCH_FRAME_SIZE = (560, 880)
WATCH_SCREEN = (72, 192, 416, 496)   # x, y, width, height of the frame's opening
WATCH_SIZE = (336, 528)              # IMAGE_SIZES['shot-watch-']: 2x the page's 168 px


def config(name, shape):
    """The text between `export const <name> = [ or {` and its closing line."""
    src = CONFIG.read_text(encoding="utf-8")
    m = re.search(r"export const %s = \%s(.*?)\n\%s;" % (name, *shape), src, re.S)
    if not m:
        sys.exit(f"{CONFIG.name}: no `export const {name} = {shape[0]} … {shape[1]};`: it "
                 f"moved or changed shape, and this script reads it from there.")
    return re.sub(r"//[^\n]*", "", m.group(1))


def js_map(name):
    pairs = re.findall(r"['\"]?([\w-]+)['\"]?\s*:\s*'([^']+)'", config(name, "{}"))
    return dict(pairs) or sys.exit(f"{CONFIG.name}: {name} parsed to nothing.")


def js_list(name):
    items = re.findall(r"'([^']+)'", config(name, "[]"))
    return items or sys.exit(f"{CONFIG.name}: {name} parsed to nothing.")


def phone(src):
    with Image.open(src) as im:
        im = im.convert("RGB")
        if im.size != RAW_SIZE:
            sys.exit(f"{src} is {im.size}, expected {RAW_SIZE} (iPhone 17 Pro Max)")
        ImageDraw.Draw(im).rounded_rectangle(ISLAND, radius=(ISLAND[3] - ISLAND[1] + 1) // 2, fill=(0, 0, 0))
        return im.resize(SIZE, Image.LANCZOS)


def opening(frame):
    """White where the frame's screen shows. The capture is a full rectangle and
    its corners would stick out past the round case, so everything the empty
    ground around the watch reaches is taken off."""
    ground = frame.getchannel("A").point(lambda a: 0 if a >= 250 else 255)
    for corner in ((0, 0), (WATCH_FRAME_SIZE[0] - 1, 0)):
        ImageDraw.floodfill(ground, corner, 0)
    return ground


def watch(src, frame, mask):
    x, y, w, h = WATCH_SCREEN
    with Image.open(src) as im:
        if im.size != (w, h):
            sys.exit(f"{src} is {im.size}, the watch's screen is {(w, h)}")
        screen = Image.new("RGBA", WATCH_FRAME_SIZE)
        screen.paste(im.convert("RGBA"), (x, y))
    out = Image.new("RGBA", WATCH_FRAME_SIZE)
    out.paste(screen, (0, 0), mask)
    out.alpha_composite(frame)
    return out.resize(WATCH_SIZE, Image.LANCZOS)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    src = ap.add_mutually_exclusive_group(required=True)
    src.add_argument("--app", type=Path, metavar="DIR", help="the phone screens")
    src.add_argument("--watch", type=Path, metavar="DIR", help="the Apple Watch screens")
    ap.add_argument("locales", nargs="*", help="site locales; default: every one in SHOT_LOCALE")
    ap.add_argument("--only", action="append", metavar="SHOT", help="just this site name; repeatable")
    args = ap.parse_args()

    shot_locale = js_map("SHOT_LOCALE")
    sources = js_map("WATCH_SHOT_SOURCES") if args.watch else {n: n for n in js_list("APP_SHOTS")}
    if args.only:
        missing = [s for s in args.only if s not in sources.values()]
        if missing:
            sys.exit(f"not a site picture: {', '.join(missing)}")
        sources = {raw: name for raw, name in sources.items() if name in args.only}
    wanted = args.locales or list(shot_locale)
    unknown = [loc for loc in wanted if loc not in shot_locale]
    if unknown:
        sys.exit(f"not in SHOT_LOCALE: {', '.join(unknown)}")

    frame = mask = None
    if args.watch:
        frame = Image.open(WATCH_FRAME).convert("RGBA")
        if frame.size != WATCH_FRAME_SIZE:
            sys.exit(f"{WATCH_FRAME.name} is {frame.size}, expected {WATCH_FRAME_SIZE}")
        mask = opening(frame)

    problems, sizes = [], []
    for loc in wanted:
        folder = args.watch / shot_locale[loc] if args.watch else args.app / loc
        (OUT / loc).mkdir(parents=True, exist_ok=True)
        for raw, name in sources.items():
            file = folder / f"{raw}.png"
            if not file.is_file():
                problems.append(f"{loc}: {file} is missing")
                continue
            out = watch(file, frame, mask) if args.watch else phone(file)
            dest, q = OUT / loc / f"{name}.webp", QUALITY
            out.save(dest, "WEBP", quality=q, method=6)
            # A busy screen can land just over budget at 80: only that file
            # drops quality, the rest of the set keeps 80.
            while dest.stat().st_size > BUDGET and q > MIN_QUALITY:
                q -= 5
                out.save(dest, "WEBP", quality=q, method=6)
            kb = dest.stat().st_size / 1024
            sizes.append(kb)
            if kb * 1024 > BUDGET:
                print(f"over budget: {loc}/{name} {kb:.0f}K at quality {q}")
    if sizes:
        print(f"{len(sizes)} files, {sum(sizes):.0f}K in all, the largest {max(sizes):.0f}K")
    if problems:
        print("\n".join(problems), file=sys.stderr)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
