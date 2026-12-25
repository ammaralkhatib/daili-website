#!/usr/bin/env python3
"""Turn the app's recorded scenes into the home page's "See it in action" films.

    python3 tools/make-site-films.py <dir>            # every film, every language in <dir>
    python3 tools/make-site-films.py <dir> --only site-voice --locale de

<dir> is what familyplanner-app's `tool/site-shots.sh films <dir> en,de` wrote:
the real app, one picture per change of the screen, and where the finger went
(<dir>/help/films/<loc>/<id>.json, <dir>/static/help/media/<loc>/films/<id>/*.webp;
the scenes are tool/site-films.json there). This draws the pictures over each
other with the same timing as the Help center's player (static/assets/help-film.js;
the numbers below are its numbers) and writes, for site-<name>:

    static/assets/video/<loc>/flow-<name>.mp4    590 x 1278, 30 pictures a second, no sound
    static/assets/video/<loc>/flow-<name>.webp   the first picture

Films run in real seconds: nothing is sped up. The output is committed; the
build never runs this. Needs Pillow and ffmpeg.
"""

import argparse
import json
import subprocess
import sys
from pathlib import Path

try:
    from PIL import Image, ImageDraw
except ImportError:
    sys.exit("Pillow is missing.  pip3 install pillow")

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "static" / "assets" / "video"
SIZE = (590, 1278)     # FLOW_VIDEO_SIZE in site.config.mjs
FPS = 30
MOVE, PRESS, HOLD, DRAG = 0.7, 0.14, 0.7, 0.8
CHANGE, LOOK, LETTERS = 0.34, 1.0, 0.3
# Films that begin inside the feature: this many first scenes are only the way
# there (Home, the row of lists) and are left out.
SKIP = {"site-calendar": 1, "site-shopping": 2, "site-todos": 2}
FINGER = 54            # across, in pixels of the film


def times(scenes):
    """When each picture comes in (`from`), and every touch of the finger."""
    t, touches = 0.0, []
    for i, s in enumerate(scenes):
        nxt = scenes[i + 1] if i + 1 < len(scenes) else {}
        if s.get("at"):
            t += MOVE
            down = s["act"] != "point"
            touch = {"t": t, "x": s["at"][0], "y": s["at"][1], "tap": down, "up": t}
            touches.append(touch)
            if s["act"] == "press":
                t += HOLD
            if s.get("to"):
                t += HOLD / 2
                touch["up"] = t
                t += DRAG
                touches.append({"t": t, "x": s["to"][0], "y": s["to"][1], "tap": True, "up": t, "way": DRAG})
            touches[-1]["up"] = t
            if down:
                t += PRESS
        s["from"] = t
        typing = s["act"] == "type"
        t += LETTERS if typing else CHANGE + LOOK if s.get("file") else LOOK
        if typing and nxt.get("act") != "type":
            t += LOOK / 2
        t += s.get("hold", 0)
    return t, touches


def finger(t, touches):
    """Where the finger is, how hard it presses, how visible it is."""
    a = b = None
    for touch in touches:
        if touch["t"] <= t:
            a = touch
        else:
            b = touch
            break
    way = 1 - min(1, (b["t"] - t) / b.get("way", MOVE)) if b else 0
    way = way * way * (3 - 2 * way)
    start = a or {"x": 0.6, "y": 1.06}
    x, y = start["x"], start["y"]
    if b and way > 0:
        x, y = x + (b["x"] - x) * way, y + (b["y"] - y) * way
    near = min(max(0, t - a["up"]) if a and a["tap"] else 9, b["t"] - t if b and b["tap"] else 9)
    if b and b.get("way") and way > 0:
        near = 0
    rest = min(t - a["up"] if a else 9, max(0, b["t"] - t - MOVE) if b else 9)
    if b and way > 0:
        rest = 0
    return x, y, max(0, 1 - near / 0.16), max(0, min(1, 1 - (rest - 0.9) / 0.3))


def draw_finger(frame, x, y, push, seen):
    if seen <= 0:
        return
    k, r = 4, FINGER / 2 * (1 - 0.28 * push)
    box = FINGER * 2
    dot = Image.new("RGBA", (box * k, box * k))
    d = ImageDraw.Draw(dot)
    c = box * k / 2
    if push > 0:
        ring = r + 24 * push
        d.ellipse([c - ring * k, c - ring * k, c + ring * k, c + ring * k], fill=(233, 169, 59, int(140 * seen)))
    for grow in (9, 6, 3):      # a soft shadow, so it shows on white too
        d.ellipse([c - (r + grow) * k, c - (r + grow - 4) * k, c + (r + grow) * k, c + (r + grow + 4) * k], fill=(21, 39, 31, int(22 * grow / 3 * seen)) if push <= 0 else None)
    d.ellipse([c - r * k, c - r * k, c + r * k, c + r * k], fill=(255, 255, 255, int(228 * seen)),
              outline=(21, 39, 31, int(70 * seen)), width=k)
    dot = dot.resize((box, box), Image.LANCZOS)
    px, py = round(x * SIZE[0] - box / 2), round(y * SIZE[1] - box / 2)
    frame.paste(dot, (px, py), dot)


def render(film, media, dest):
    data = json.loads(film.read_text(encoding="utf-8"))
    skip = SKIP.get(film.stem, 0)
    scenes = [{"act": "start", "file": s["file"], "box": s["box"], "enter": "cut"} if i == skip else s
              for i, s in enumerate(data["scenes"])]
    total, touches = times(scenes[skip:])
    # Every state of the screen as one whole picture.
    whole, layers = None, []
    for n, s in enumerate(scenes):
        if not s.get("file"):
            continue
        with Image.open(media / s["file"]) as im:
            part = im.convert("RGB")
        x, y, w, h = s["box"]
        now = whole.copy() if whole else Image.new("RGB", (data["w"], data["h"]), (250, 249, 244))
        now.paste(part.resize((w, h)) if part.size != (w, h) else part, (x, y))
        whole = now
        if n < skip:
            continue
        layers.append((s, now.resize(SIZE, Image.LANCZOS)))
    dest.parent.mkdir(parents=True, exist_ok=True)
    layers[0][1].save(dest.with_suffix(".webp"), "WEBP", quality=82, method=6)
    enc = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
         "-s", f"{SIZE[0]}x{SIZE[1]}", "-r", str(FPS), "-i", "-", "-an", "-c:v", "libx264",
         "-preset", "slow", "-crf", "25", "-tune", "animation", "-pix_fmt", "yuv420p", "-threads", "2",
         "-movflags", "+faststart", str(dest)], stdin=subprocess.PIPE)
    for n in range(int(total * FPS) + 1):
        t = n / FPS
        i = max(k for k, (s, _) in enumerate(layers) if k == 0 or t >= s["from"])
        s, new = layers[i]
        p = 1.0 if i == 0 or s["act"] == "type" else min(1, (t - s["from"]) / CHANGE)
        p = 1 - (1 - p) ** 3
        if p >= 1:
            frame = new.copy()
        else:
            old = layers[i - 1][1]
            if s["enter"] == "push":
                frame = old.copy()
                frame.paste(new, (round((1 - p) * SIZE[0]), 0))
            elif s["enter"] == "sheet" and s.get("sheetTop", 0) > 0.02:
                top = round(s["sheetTop"] * SIZE[1])
                frame = old.copy()
                frame.paste(Image.blend(old, new, p).crop((0, 0, SIZE[0], top)), (0, 0))
                frame.paste(new.crop((0, top, *SIZE)), (0, top + round((1 - p) * (SIZE[1] - top))))
            else:
                frame = Image.blend(old, new, p)
        draw_finger(frame, *finger(t, touches))
        enc.stdin.write(frame.tobytes())
    enc.stdin.close()
    if enc.wait():
        sys.exit(f"ffmpeg failed on {film}")
    print(f"{dest.relative_to(OUT)}  {total:.1f} s  {dest.stat().st_size / 1024:.0f}K")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("dir", type=Path)
    ap.add_argument("--only", action="append")
    ap.add_argument("--locale", action="append")
    args = ap.parse_args()
    films = sorted((args.dir / "help" / "films").glob("*/site-*.json"))
    films = [f for f in films if (not args.only or f.stem in args.only) and (not args.locale or f.parent.name in args.locale)]
    if not films:
        sys.exit(f"no site-*.json under {args.dir}/help/films")
    for film in films:
        loc = film.parent.name
        media = args.dir / "static" / "help" / "media" / loc / "films" / film.stem
        render(film, media, OUT / loc / f"flow-{film.stem.removeprefix('site-')}.mp4")


if __name__ == "__main__":
    main()
