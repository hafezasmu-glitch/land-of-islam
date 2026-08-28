"""
LAND OF ISLAM -- PWA icon generator (technical/offline task only)

Why this exists: the live site's actual logo is hosted at
https://i.postimg.cc/sxKPf81D/Land-of-Isalm-Logo.png (an external host that
is not reachable from this build sandbox's network allowlist). The manifest
requires locally-hosted icon files for reliable offline/installed-app
behaviour, so this script renders a small icon set using ONLY the site's own
existing design tokens and an SVG motif that is already part of the page
(the 8-point "loi-notice-star" polygon used in the Knowledge Library notice
banner), on the site's existing emerald background colour.

This does NOT change, replace, or remove the real <img> logo anywhere on
the site -- every existing logo reference (header, footer, loader, favicon
links) is left completely untouched pointing at the original remote URL.
These generated files are ONLY referenced from the new manifest.webmanifest
/ apple-touch-icon-local link that did not exist before this upgrade.

If/when the real logo file is available, simply replace the PNGs in
icons/ (keeping the same filenames/sizes) and no other change is required.
"""
from PIL import Image, ImageDraw
import math

# ---- site colour tokens (copied from :root in index.html) ----
EMERALD_900 = (10, 42, 33)      # --emerald-900 #0A2A21 (site's theme-color)
EMERALD_950 = (6, 26, 21)       # --emerald-950 #061A15
GOLD_300 = (233, 206, 134)      # --gold-300 #E9CE86
GOLD_500 = (201, 162, 75)       # --gold-500 #C9A24B
GOLD_600 = (173, 133, 52)       # --gold-600 #AD8534

# 8-point star polygon, taken verbatim from the existing
# `.loi-notice-star` SVG in the page (viewBox 0 0 200 200), normalised to 0..1
STAR_POINTS = [
    (100, 10), (118, 72), (182, 72), (130, 110), (150, 172),
    (100, 134), (50, 172), (70, 110), (18, 72), (82, 72),
]
STAR_POINTS_N = [(x / 200.0, y / 200.0) for x, y in STAR_POINTS]


def radial_bg(size, c_center, c_edge):
    """Simple radial gradient background (approximates the site's emerald glow)."""
    img = Image.new("RGB", (size, size), c_edge)
    px = img.load()
    cx, cy = size / 2, size / 2
    maxd = math.hypot(cx, cy)
    for y in range(size):
        for x in range(size):
            d = math.hypot(x - cx, y - cy) / maxd
            d = min(d, 1.0)
            r = int(c_center[0] + (c_edge[0] - c_center[0]) * d)
            g = int(c_center[1] + (c_edge[1] - c_center[1]) * d)
            b = int(c_center[2] + (c_edge[2] - c_center[2]) * d)
            px[x, y] = (r, g, b)
    return img


def draw_star(img, scale=1.0, offset=(0, 0)):
    size = img.size[0]
    draw = ImageDraw.Draw(img, "RGBA")
    ox, oy = offset
    pts = [((x * scale + ox) * size, (y * scale + oy) * size) for x, y in STAR_POINTS_N]
    # soft glow (a few translucent gold strokes behind the solid star)
    for w, alpha in [(size * 0.045, 40), (size * 0.03, 70)]:
        draw.line(pts + [pts[0]], fill=GOLD_500 + (alpha,), width=max(1, int(w)))
    draw.polygon(pts, fill=GOLD_300 + (255,), outline=GOLD_600 + (255,))
    return img


def make_icon(size, maskable=False):
    img = radial_bg(size, EMERALD_900, EMERALD_950).convert("RGBA")
    if maskable:
        # maskable icons must keep all meaningful content inside the
        # centre "safe zone" (a circle covering ~80% of the square)
        draw_star(img, scale=0.5, offset=(0.25, 0.25))
    else:
        draw_star(img, scale=0.62, offset=(0.19, 0.19))
    return img


def rounded(img, radius_pct=0.22):
    size = img.size[0]
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    r = int(size * radius_pct)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(img, (0, 0), mask)
    return out


import os
os.makedirs("icons", exist_ok=True)

# Standard (rounded-square, "any" purpose) icons
for size in (512, 384, 192, 152, 144, 128, 96, 72):
    ic = rounded(make_icon(size, maskable=False))
    ic.save(f"icons/icon-{size}.png")

# Maskable icons (full-bleed background, safe-zone content, purpose "maskable")
for size in (512, 192):
    ic = make_icon(size, maskable=True)
    ic.save(f"icons/icon-{size}-maskable.png")

# Apple touch icon (opaque, no alpha, 180x180)
apple = make_icon(180, maskable=False).convert("RGB")
apple.save("icons/apple-touch-icon.png")

# Favicons
for size in (32, 16):
    ic = rounded(make_icon(size, maskable=False), radius_pct=0.28)
    ic.save(f"icons/favicon-{size}.png")

print("icons generated:", os.listdir("icons"))
