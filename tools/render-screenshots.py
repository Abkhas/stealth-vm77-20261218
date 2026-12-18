#!/usr/bin/env python3
"""THE STATUE GARDEN screenshots 1024x640.
One giant coherent hall fills every frame; the scene says the rule:
GUARDS ONLY SEE MOVEMENT — FREEZE AND YOU ARE FURNITURE."""
import math, random
from PIL import Image, ImageDraw, ImageFont

B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def F(s): return ImageFont.truetype(B, s)
W, H = 1024, 640

def txt(d, xy, s, size, fill="#ffffff", anchor="mm", stroke=0):
    d.text(xy, s, font=F(size), fill=fill, anchor=anchor,
           stroke_width=stroke, stroke_fill="#0d1b22")

def sign(d, x, y, s, bg, size=24, fg="#ffffff"):
    w = d.textlength(s, font=F(size)) + 30
    d.rounded_rectangle([x-w/2, y-22, x+w/2, y+22], 10, fill=bg,
                        outline="#ffffff", width=3)
    txt(d, (x, y), s, size, fg)

def floor(d, vertical=False):
    d.rectangle([0, 96, W, H-46], fill="#20303a")
    for yy in range(8):
        for xx in range(13):
            if (xx+yy) % 2:
                d.rectangle([xx*80, 96+yy*62, xx*80+80, 96+yy*62+62], fill="#2a404c")
    if vertical:
        d.rectangle([452, 96, 572, H-46], fill="#7a1f2b")
        d.rectangle([462, 96, 562, H-46], fill="#93303d")
    else:
        d.rectangle([0, 322, W, 398], fill="#7a1f2b")
        d.rectangle([0, 330, W, 390], fill="#93303d")
    # columns
    for x in (36, W-36):
        for y in (150, 300, 450):
            d.ellipse([x-24, y-24, x+24, y+24], fill="#8a97a3", outline="#e7f5ff", width=3)
            d.ellipse([x-13, y-13, x+13, y+13], fill="#c3ced6")

def banner(d, sub):
    d.rectangle([0, 0, W, 96], fill="#0d1b22")
    txt(d, (W/2, 30), "GUARDS ONLY SEE MOVEMENT. FREEZE = FURNITURE.", 34, "#ffd43b")
    txt(d, (W/2, 70), sub, 21, "#e7f5ff")

def footer(d, right):
    d.rectangle([0, H-46, W, H], fill="#0d1b22")
    txt(d, (16, H-23), "1 BANK $310 · 2 TOPPLE -$40 · 3 BELL -$45 · 4 CARRY $640", 19, "#e7f5ff", "lm")
    txt(d, (W-16, H-23), right, 19, "#8ce99a", "rm")

def cone(img, x, y, ang, rng=330, half=0.46, hot=False):
    pts = [(x, y)]
    for i in range(25):
        a = ang-half+2*half*i/24
        pts.append((x+math.cos(a)*rng, y+math.sin(a)*rng))
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(ov)
    od.polygon(pts, fill=(255, 55, 35, 118 if hot else 84))
    od.line(pts[1:], fill=(255, 45, 20, 255), width=4)
    img.paste(Image.alpha_composite(img.convert("RGBA"), ov).convert("RGB"), (0, 0))
    return ImageDraw.Draw(img)

def statue(d, x, y, pose, gold=False, fallen=False, scale=1.0):
    s = scale
    body = "#ffd43b" if gold else "#adb5bd"
    dark = "#b8860b" if gold else "#6c757d"
    if fallen:
        d.rectangle([x-58*s, y+6*s, x+58*s, y+26*s], fill="#495057")
        d.ellipse([x+38*s, y-8*s, x+74*s, y+28*s], fill=body, outline=dark, width=3)
        d.rectangle([x-40*s, y-2*s, x+42*s, y+18*s], fill=body, outline=dark, width=3)
        for i in range(7):
            a = i*0.9
            d.line([x+math.cos(a)*70*s, y+10*s+math.sin(a)*22*s,
                    x+math.cos(a)*92*s, y+10*s+math.sin(a)*30*s], fill="#ffe08a", width=3)
        return
    d.rectangle([x-30*s, y+30*s, x+30*s, y+48*s], fill="#495057", outline="#ced4da", width=2)
    d.ellipse([x-16*s, y-52*s, x+16*s, y-20*s], fill=body, outline=dark, width=3)
    d.polygon([(x-13*s, y-22*s), (x+13*s, y-22*s), (x+22*s, y+32*s), (x-22*s, y+32*s)], fill=body, outline=dark)
    arms = {0: (34, -44), 1: (26, 10), 2: (40, -14), 3: (24, 30)}[pose]
    d.line([x, y-10*s, x+arms[0]*s, y+arms[1]*s], fill=body, width=int(10*s))
    d.line([x, y-10*s, x-26*s, y+14*s], fill=body, width=int(10*s))

def rows(d, seed=0, skip=()):
    rnd = random.Random(seed)
    for r, y in enumerate((180, 268, 452, 540)):
        for c in range(7):
            x = 130 + c*128 + (18 if r % 2 else -10)
            if (r, c) in skip:
                continue
            statue(d, x, y, (c+r+seed) % 4, scale=0.92)
            if rnd.random() < 0.3:
                d.ellipse([x-44, y+40, x+44, y+54], fill="#16242c")

def warden(d, x, y, name, coat, wary=False):
    d.ellipse([x-34, y-34, x+34, y+34], fill=coat, outline="#ffffff", width=4)
    d.polygon([(x-26, y-28), (x+26, y-28), (x, y-62)], fill="#212529", outline="#fff")
    txt(d, (x, y+2), name, 17)
    d.ellipse([x-6, y-16, x+6, y-4], fill="#ffe8cc")
    if wary:
        sign(d, x, y-92, "WARY", "#e03131", 25)

def player(d, x, y, label, moving=False):
    statue(d, x, y, 0, gold=not moving, scale=1.18)
    if moving:
        d.ellipse([x-20, y-62, x+20, y-22], fill="#ff3b1f", outline="#fff", width=3)
    d.rectangle([x-42, y-72, x+42, y+58], outline="#ffffff", width=4)
    sign(d, x, y+82, label, "#e03131" if moving else "#1e7a34", 21)

def crown(d, x, y):
    d.polygon([(x-26, y), (x-26, y-24), (x-10, y-8), (x, y-32),
               (x+10, y-8), (x+26, y-24), (x+26, y)], fill="#ffd43b", outline="#b8860b")
    txt(d, (x, y+18), "CROWN $640", 17, "#ffd43b", stroke=3)

def gate(d, x=946):
    d.rounded_rectangle([x-44, 250, x+44, 470], 18, fill="#ffe08a", outline="#fff", width=4)
    d.rounded_rectangle([x-30, 268, x+30, 470], 12, fill="#fff3bf")
    txt(d, (x, 232), "DAWN GATE", 20, "#ffd43b", stroke=3)

def shot1():
    img = Image.new("RGB", (W, H), "#20303a"); d = ImageDraw.Draw(img)
    floor(d); banner(d, "336 HALLS · 1,344 WARDENS · 1,008 MEDALS · BANK $310 OR CARRY $640")
    rows(d, 1, skip={(1, 3), (2, 3)})
    d = cone(img, 300, 268, 0.15, 380)
    d = cone(img, 724, 452, math.pi-0.2, 380)
    warden(d, 300, 268, "MIRA", "#c2255c", wary=True)
    warden(d, 724, 452, "SABLE", "#5f3dc4")
    warden(d, 150, 520, "OTTO", "#1971c2")
    warden(d, 880, 180, "JUNIPER", "#0b7285")
    crown(d, 640, 196)
    player(d, 512, 360, "YOU · FROZEN")
    sign(d, 560, 140, "CONE WASHES OVER YOU — SEEN 78% → 31%", "#1e7a34", 23)
    sign(d, 300, 560, "MIRA REMEMBERS THE WEST PLINTH", "#5f3dc4", 20)
    footer(d, "SEEN 31% · FURNITURE")
    return img

def shot2():
    img = Image.new("RGB", (W, H), "#20303a"); d = ImageDraw.Draw(img)
    floor(d); banner(d, "MOVE ONLY WHILE CONES ARE TURNED · MIRA TURNS 3.2s · FORGETS 9s")
    rows(d, 2, skip={(1, 2), (1, 4)})
    # dashed motion trail
    for i in range(14):
        x = 300+i*26; y = 268+math.sin(i*0.7)*14
        d.ellipse([x-6, y-6, x+6, y+6], fill="#ff6b6b")
    d = cone(img, 724, 268, math.pi, 400, hot=True)
    d = cone(img, 300, 452, -0.5, 330)
    warden(d, 724, 268, "MIRA", "#c2255c", wary=True)
    warden(d, 300, 452, "OTTO", "#1971c2")
    warden(d, 880, 520, "SABLE", "#5f3dc4")
    crown(d, 880, 196)
    player(d, 560, 268, "YOU · MOVING!", moving=True)
    sign(d, 512, 150, "MOVING IN A CONE — SEEN 78% AND CLIMBING", "#e03131", 24)
    sign(d, 250, 560, "FREEZE = SEEN COOLS 26%/s BY A PLINTH", "#1e7a34", 20)
    footer(d, "SEEN 78% · FREEZE NOW")
    return img

def shot3():
    img = Image.new("RGB", (W, H), "#20303a"); d = ImageDraw.Draw(img)
    floor(d, vertical=True); banner(d, "TOPPLE A STATUE -$40: EVERY GAZE TURNS TO THE CRASH FOR 4 SECONDS")
    rows(d, 3, skip={(2, 1), (1, 5)})
    statue(d, 250, 452, 0, fallen=True, scale=1.15)
    sign(d, 250, 520, "CRASH! -$40", "#e8590c", 24)
    for (x, y, name, coat) in [(724, 180, "MIRA", "#c2255c"), (880, 452, "SABLE", "#5f3dc4"),
                               (512, 540, "OTTO", "#1971c2"), (150, 180, "JUNIPER", "#0b7285")]:
        d = cone(img, x, y, math.atan2(452-y, 250-x), 360)
        warden(d, x, y, name, coat)
    crown(d, 768, 268)
    player(d, 640, 360, "YOU · SLIPPING PAST")
    sign(d, 640, 150, "THEY SEARCH THE CRASH, NOT YOU", "#1e7a34", 23)
    footer(d, "GAZES TURNED · 3.6s LEFT")
    return img

def shot4():
    img = Image.new("RGB", (W, H), "#20303a"); d = ImageDraw.Draw(img)
    floor(d); banner(d, "DAWN -$2/s · BLIND DASH EV -$410 · BELL ROPE -$45 SWINGS EVERY CONE EAST")
    rows(d, 4, skip={(1, 5), (2, 5)})
    gate(d)
    d = cone(img, 300, 180, 0.5, 340)
    d = cone(img, 512, 540, -0.9, 340)
    warden(d, 300, 180, "JUNIPER", "#0b7285")
    warden(d, 512, 540, "OTTO", "#1971c2")
    warden(d, 150, 360, "MIRA", "#c2255c")
    # bank vault plinth west
    d.rounded_rectangle([86, 452, 226, 540], 12, fill="#0b3d2e", outline="#8ce99a", width=4)
    txt(d, (156, 482), "BANK $310", 24, "#8ce99a")
    txt(d, (156, 514), "UNSEEN · SURE", 17, "#d3f9d8")
    player(d, 800, 360, "YOU · CARRYING ♛")
    sign(d, 512, 150, "CARRY $640 OUT — OR BANK $310 AND LIVE", "#5f3dc4", 24)
    sign(d, 800, 540, "CAUGHT MOVING = LOSE ALL", "#e03131", 21)
    footer(d, "BOT 336/336 · DAWN 0:41")
    return img

if __name__ == "__main__":
    import os
    os.makedirs("screenshots", exist_ok=True)
    for name, fn in [("1-the-statue-garden.jpg", shot1), ("2-moving-is-seen.jpg", shot2),
                     ("3-topple-the-statue.jpg", shot3), ("4-dawn-gate.jpg", shot4)]:
        img = fn()
        img.save(f"screenshots/{name}", quality=88)
        print(name, os.path.getsize(f"screenshots/{name}"))
