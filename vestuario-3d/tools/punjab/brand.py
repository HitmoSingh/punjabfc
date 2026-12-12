"""Écusson, icônes, logotype et images de partage du Punjab F.C.

    python tools/punjab/brand.py --logo <écusson PNG>

- public/escudo/punjab.png, favicon.png, apple-touch-icon.png et og/escudo.png à partir de l'écusson
- public/escudo/punjab-logotipo.svg : « PUNJAB F.C. » en tracés, dans la lettre du flocage
- og/<kit>-<face>.png : maillots détourés des images de partage, tirés des textures 3D
Met à jour la taille de l'écusson dans club.json. À lancer après kit_mockup.py.
"""
import argparse
import json
import sys
from pathlib import Path

import cv2
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from glb import uv_masks  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
CLUB = ROOT / "clubs" / "punjab"
FONT = CLUB / "og" / "PunjabFlocage.ttf"


def crest(logo_path):
    logo = cv2.imread(str(logo_path), cv2.IMREAD_UNCHANGED)
    ys, xs = np.nonzero(logo[..., 3] > 8)
    logo = logo[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
    if max(logo.shape[:2]) > 1200:
        k = 1200 / max(logo.shape[:2])
        logo = cv2.resize(logo, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
    out = CLUB / "public" / "escudo"
    out.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(out / "punjab.png"), logo)
    for name, size, bg in (("favicon.png", 96, None), ("apple-touch-icon.png", 180, (11, 7, 5))):
        icon = np.zeros((size, size, 4), np.uint8)
        if bg:
            icon[..., :3], icon[..., 3] = bg, 255
        pad = 0 if bg is None else round(size * 0.08)
        k = (size - 2 * pad) / max(logo.shape[:2])
        c = cv2.resize(logo, None, fx=k, fy=k, interpolation=cv2.INTER_AREA)
        y0, x0 = (size - c.shape[0]) // 2, (size - c.shape[1]) // 2
        a = c[..., 3:4] / 255
        roi = icon[y0 : y0 + c.shape[0], x0 : x0 + c.shape[1]]
        roi[..., :3] = roi[..., :3] * (1 - a) + c[..., :3] * a
        roi[..., 3] = np.maximum(roi[..., 3], c[..., 3])
        cv2.imwrite(str(out / name), icon)
    k = 220 / logo.shape[0]
    cv2.imwrite(str(CLUB / "og" / "escudo.png"), cv2.resize(logo, None, fx=k, fy=k, interpolation=cv2.INTER_AREA))
    return logo.shape[1], logo.shape[0]


def wordmark(text="PUNJAB F.C."):
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    from fontTools.ttLib import TTFont

    font = TTFont(FONT)
    gs, cmap = font.getGlyphSet(), font.getBestCmap()
    cap = font["OS/2"].sCapHeight
    h = 100
    scale = h / cap
    pen, x = SVGPathPen(gs), 0.0
    for ch in text:
        g = cmap[ord(ch)]
        gs[g].draw(TransformPen(pen, (scale, 0, 0, -scale, x, h)))
        x += gs[g].width * scale
    w = round(x)
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><path fill="#f5f7fb" d="{pen.getCommands()}"/></svg>\n'
    (CLUB / "public" / "escudo" / "punjab-logotipo.svg").write_text(svg)
    return w, h


def og_shirts():
    kit_info = json.loads((CLUB / "kit.json").read_text())
    for kit in ("campo", "portero"):
        crop = kit_info[kit]["crop"]
        masks = uv_masks(CLUB / "public" / "models" / f"camiseta-{kit}.glb", crop["w"] * 2, crop["h"] * 2)
        for side in ("front", "back"):
            tex = cv2.imread(str(CLUB / "public" / "kit" / f"{kit}-{side}.webp"))
            a = cv2.GaussianBlur(masks[side].astype(np.float32) * 255, (0, 0), 1.5)
            rgba = np.dstack([tex, a.astype(np.uint8)])
            size = (round(600 * crop["w"] / crop["h"]), 600)
            cv2.imwrite(str(CLUB / "og" / f"{kit}-{side}.png"), cv2.resize(rgba, size, interpolation=cv2.INTER_AREA))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--logo", required=True)
    a = ap.parse_args()
    cw, ch = crest(a.logo)
    ww, wh = wordmark()
    og_shirts()
    p = CLUB / "club.json"
    c = json.loads(p.read_text())
    c["crest"].update(width=cw, height=ch)
    c["wordmark"].update(width=ww, height=wh)
    p.write_text(json.dumps(c, indent=2, ensure_ascii=False) + "\n")
    print("écusson", cw, "×", ch, "· logotype", ww, "×", wh, "· images de partage ok")


if __name__ == "__main__":
    main()
