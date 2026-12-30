"""Draws the Nazzil icons: a rounded orange tile with a white downward arrow.

Usage: python3 scripts/make-icons.py          (needs Pillow)
Then:  cd app && npx tauri icon ../assets/nazzil/app-icon.png   (makes .icns, .ico and the PNG sizes)
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
S = 4  # supersampling


def arrow(d, size, ink, width, top, tip, wing, base_y, base_half, dot=None):
    """Arrow shaft + head + tray line, all with round ends, on a `size` canvas."""
    c = size / 2

    def line(a, b):
        d.line([a, b], fill=ink, width=round(width))
        for x, y in (a, b):
            d.ellipse([x - width / 2, y - width / 2, x + width / 2, y + width / 2], fill=ink)

    line((c, top), (c, tip))
    line((c - wing, tip - wing), (c, tip))
    line((c + wing, tip - wing), (c, tip))
    line((c - base_half, base_y), (c + base_half, base_y))
    if dot:
        x, y, r, colour = dot
        d.ellipse([x - r, y - r, x + r, y + r], fill=colour)


def app_icon(px=1024):
    n = px * S
    im = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    # Tile with the margin macOS icons keep; a vertical orange gradient.
    m, r = n * 0.098, n * 0.185
    grad = Image.new("RGBA", (n, n))
    gd = ImageDraw.Draw(grad)
    top, bottom = (251, 146, 60), (234, 88, 12)
    for y in range(n):
        t = y / (n - 1)
        gd.line([(0, y), (n, y)], fill=tuple(round(a + (b - a) * t) for a, b in zip(top, bottom)) + (255,))
    mask = Image.new("L", (n, n), 0)
    ImageDraw.Draw(mask).rounded_rectangle([m, m, n - m, n - m], radius=r, fill=255)
    im.paste(grad, (0, 0), mask)
    d = ImageDraw.Draw(im)
    arrow(d, n, (255, 255, 255, 255), n * 0.074, n * 0.275, n * 0.615, n * 0.150, n * 0.735, n * 0.185)
    return im.resize((px, px), Image.LANCZOS)


def tray(px, ink, busy, dot_colour):
    n = px * S * 4
    im = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    dot = (n * 0.80, n * 0.22, n * 0.13, dot_colour) if busy else None
    arrow(d, n, ink, n * 0.115, n * 0.14, n * 0.62, n * 0.20, n * 0.86, n * 0.30, dot)
    return im.resize((px, px), Image.LANCZOS)


out = ROOT / "assets" / "nazzil"
out.mkdir(parents=True, exist_ok=True)
app_icon().save(out / "app-icon.png")
icons = ROOT / "app" / "src-tauri" / "icons" / "tray"
white, dark, black, orange = (255, 255, 255, 255), (32, 33, 36, 255), (0, 0, 0, 255), (249, 115, 22, 255)
tray(32, white, False, None).save(icons / "tray-idle.png")
tray(32, white, True, orange).save(icons / "tray-downloading.png")
tray(32, dark, False, None).save(icons / "tray-idle-light.png")
tray(32, dark, True, orange).save(icons / "tray-downloading-light.png")
tray(64, black, False, None).save(icons / "tray-idle-template.png")
tray(64, black, True, black).save(icons / "tray-downloading-template.png")
print("icons written")
