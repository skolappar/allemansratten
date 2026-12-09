#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Allemansrätten: grön ruta med en ljusgrön gran och
en gul sol. Inga bokstäver, inga tunna streck."""
from PIL import Image, ImageDraw

GREEN = (47, 107, 79, 255)
DARKGREEN = (34, 48, 58, 255)
PINE = (233, 242, 224, 255)
GOLD = (232, 181, 58, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=GREEN)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=GREEN)
    k = S * safe
    m = (S - k) / 2
    # sol i övre hörnet
    d.ellipse([m + k * 0.66, m + k * 0.10, m + k * 0.90, m + k * 0.34], fill=GOLD)
    # gran: stam + tre våningar
    d.rectangle([m + k * 0.46, m + k * 0.78, m + k * 0.54, m + k * 0.90], fill=DARKGREEN)
    d.polygon([(m + k * 0.50, m + k * 0.12), (m + k * 0.74, m + k * 0.46), (m + k * 0.26, m + k * 0.46)], fill=PINE)
    d.polygon([(m + k * 0.50, m + k * 0.34), (m + k * 0.80, m + k * 0.68), (m + k * 0.20, m + k * 0.68)], fill=PINE)
    d.polygon([(m + k * 0.50, m + k * 0.56), (m + k * 0.86, m + k * 0.84), (m + k * 0.14, m + k * 0.84)], fill=PINE)
    return im.resize((size, size), Image.LANCZOS)


icon(512).save("public/icon-512.png")
icon(192).save("public/icon-192.png")
icon(180, full_bleed=True).save("public/apple-touch-icon.png")
icon(48).save("public/favicon-48.png")
icon(512, full_bleed=True, safe=0.8).save("public/icon-maskable-512.png")
icon(192, full_bleed=True, safe=0.8).save("public/icon-maskable-192.png")

# favicon.svg i samma stil
svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Allemansrätten">
<rect width="100" height="100" rx="22" fill="#2f6b4f"/>
<circle cx="78" cy="22" r="12" fill="#e8b53a"/>
<rect x="46" y="78" width="8" height="12" fill="#22303a"/>
<path d="M50 12 L74 46 H26 Z" fill="#e9f2e0"/>
<path d="M50 34 L80 68 H20 Z" fill="#e9f2e0"/>
<path d="M50 56 L86 84 H14 Z" fill="#e9f2e0"/>
</svg>
"""
open("public/favicon.svg", "w", encoding="utf-8").write(svg)
print("ikoner skrivna")
