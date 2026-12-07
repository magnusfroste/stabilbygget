#!/usr/bin/env python3
"""Ikoner för Stabilbygget: en ruta med ett snedstreck (två trianglar), i appens färg.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

INK = (181, 80, 47)
DARK = (125, 53, 32)
PAPER = (247, 242, 230)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.22) if maskable else int(S * 0.16)
    w = S - 2 * m
    x0 = y0 = m
    x1 = y1 = S - m
    t = max(3, int(S * 0.045))
    # ramen: en fyrkant med lösa hörn
    d.rectangle([x0, y0, x1, y1], outline=PAPER, width=t)
    # snedstrecket: delar rutan i två trianglar
    d.line([x0, y1, x1, y0], fill=PAPER, width=t)
    # hörn som små knutar
    r = int(t * 1.5)
    for (cx, cy) in ((x0, y0), (x1, y0), (x0, y1), (x1, y1)):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=PAPER)
    if not maskable:
        g = int(S * 0.075)
        d.ellipse([S - m - 2 * g, m, S - m, m + 2 * g], fill=DARK)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    print("ikoner klara")


main()
