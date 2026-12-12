"""Chiffres du flocage Punjab F.C., d'après la planche de numéros de la maquette (« 123459786 »).

Le dessin de chaque chiffre est relevé sur la planche (agrandie et lissée) ; le filet intérieur est
redessiné à l'identique pour tous (même retrait, même épaisseur), et le petit écusson est découpé à
la base du chiffre, comme sur le maillot. Le 0, absent de la planche, est construit dans le même
dessin. Une série d'images par équipation : chiffre noir sur le maillot jaune, jaune sur le gardien.
Le filet et l'écusson sont transparents : ils prennent la couleur du maillot.

    python tools/punjab/digits.py --src <dossier des maquettes>   (maillot.png, logo.png)
"""
import argparse
import json
from pathlib import Path

import cv2
import numpy as np
from scipy.ndimage import binary_fill_holes, distance_transform_edt

ROOT = Path(__file__).resolve().parents[2]
CLUB = ROOT / "clubs" / "punjab"
SHEET = (495, 570, 1000, 672)  # planche de chiffres dans maillot.png
ORDER = "123459786"
Z = 10  # agrandissement de travail
HEIGHT = 760  # hauteur d'un chiffre droit dans les images finales
INK = {"campo": (20, 20, 20), "portero": (246, 181, 28)}  # RGB


def shapes(img):
    x0, y0, x1, y1 = SHEET
    g = cv2.cvtColor(img[y0:y1, x0:x1], cv2.COLOR_BGR2GRAY).astype(np.float32)
    big = cv2.GaussianBlur(cv2.resize(g, None, fx=Z, fy=Z, interpolation=cv2.INTER_CUBIC), (0, 0), 3)
    ink = (big < 115).astype(np.uint8)
    # la forme pleine, filet compris : on comble les zones claires minces (le filet), pas les
    # contreformes (l'intérieur du 4, du 6…), plus larges
    light = (1 - ink).astype(np.uint8)
    dt = distance_transform_edt(light)
    n, lab, st, _ = cv2.connectedComponentsWithStats(light)
    peak = np.zeros(n)
    np.maximum.at(peak, lab.ravel(), dt.ravel())
    border = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])
    counter = (peak >= 25) & ~np.isin(np.arange(n), border)
    full = cv2.morphologyEx(ink, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
    full[counter[lab]] = 0
    n, lab, st, _ = cv2.connectedComponentsWithStats(full)
    comps = sorted((i for i in range(1, n) if st[i, cv2.CC_STAT_AREA] > 20000), key=lambda i: st[i, 0])
    assert len(comps) == len(ORDER), len(comps)
    dist = distance_transform_edt(full)
    inset = float(np.median(dist[(full > 0) & (ink == 0)]))  # retrait du filet depuis le bord
    out = {}
    for ch, i in zip(ORDER, comps):
        x, y, w, h = st[i, :4]
        m = (lab[y : y + h, x : x + w] == i).astype(np.uint8)
        out[ch] = cv2.copyMakeBorder(m, 20, 20, 20, 20, cv2.BORDER_CONSTANT, value=0)
    straight = np.median([st[i, cv2.CC_STAT_HEIGHT] for ch, i in zip(ORDER, comps) if ch in "2457"])
    return out, inset, straight


def zero(shapes_, stroke):
    """Le 0 : même hauteur que les chiffres ronds (8, 6, 9), côtés droits et extrémités en demi-cercle."""
    hs = [shapes_[c].shape[0] - 40 for c in "869"]
    ws = [shapes_[c].shape[1] - 40 for c in "869"]
    h, w = int(np.median(hs)), int(np.median(ws) * 0.96)
    m = np.zeros((h + 40, w + 40), np.uint8)

    def stadium(img, x0, y0, x1, y1, val):
        r = (x1 - x0) // 2
        cv2.rectangle(img, (x0, y0 + r), (x1, y1 - r), val, -1)
        cv2.circle(img, (x0 + r, y0 + r), r, val, -1, cv2.LINE_AA)
        cv2.circle(img, (x0 + r, y1 - r), r, val, -1, cv2.LINE_AA)

    stadium(m, 20, 20, 20 + w, 20 + h, 1)
    sx, sy = int(stroke * 0.92), int(stroke * 0.85)
    stadium(m, 20 + sx, 20 + sy, 20 + w - sx, 20 + h - sy, 0)
    return m


def crest_holes(logo, size):
    """Parties claires de l'écusson (blanc et or) : elles seront découpées dans le chiffre."""
    a = logo[..., 3] > 128
    ys, xs = np.nonzero(a)
    logo = logo[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
    hsv = cv2.cvtColor(logo[..., :3], cv2.COLOR_BGR2HSV)
    light = ((hsv[..., 2] > 150) & (logo[..., 3] > 128)).astype(np.float32)
    k = size / max(light.shape)
    return cv2.resize(light, (max(1, round(light.shape[1] * k)), max(1, round(light.shape[0] * k))), interpolation=cv2.INTER_AREA)


def render(m, inset, line, stroke, logo, colour):
    # contours lissés : la planche est petite, le relevé brut ondule
    m = (cv2.GaussianBlur(m.astype(np.float32), (0, 0), 11) > 0.5).astype(np.uint8)
    d = distance_transform_edt(m)
    # filet : bord de la forme rétrécie de `inset`
    alpha = m.astype(np.float32)
    alpha[np.abs(d - inset) < line / 2] = 0
    # écusson à la base : là où le tracé touche le bas, au milieu de la partie la plus basse
    ys, xs = np.nonzero(m)
    bottom = ys.max()
    band = xs[ys > bottom - stroke * 0.25]
    cx = (band.min() + band.max()) / 2
    size = stroke * 0.4
    holes = crest_holes(logo, size)
    y0, x0 = int(bottom - stroke * 0.4 - holes.shape[0] / 2), int(cx - holes.shape[1] / 2)
    roi = alpha[y0 : y0 + holes.shape[0], x0 : x0 + holes.shape[1]]
    roi *= 1 - holes[: roi.shape[0], : roi.shape[1]]
    alpha = cv2.GaussianBlur(alpha, (0, 0), 1.6)
    rgba = np.zeros(m.shape + (4,), np.uint8)
    rgba[..., :3] = colour[::-1]
    rgba[..., 3] = np.clip(alpha * 255, 0, 255).astype(np.uint8)
    ys, xs = np.nonzero(rgba[..., 3] > 0)
    return rgba[max(0, ys.min() - 4) : ys.max() + 5, max(0, xs.min() - 4) : xs.max() + 5]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    a = ap.parse_args()
    src = Path(a.src)
    img = cv2.imread(str(src / "maillot.png"))
    logo = cv2.imread(str(src / "logo.png"), cv2.IMREAD_UNCHANGED)
    sh, inset, straight = shapes(img)
    stroke = 2 * distance_transform_edt(sh["1"]).max()
    sh["0"] = zero(sh, stroke)
    line = stroke * 0.075
    k = HEIGHT / straight
    index = dict(kind="png", kits={})
    for kit, colour in INK.items():
        out = CLUB / "public" / "kit" / "dorsal" / kit
        out.mkdir(parents=True, exist_ok=True)
        digits = {}
        for n in "0123456789":
            rgba = render(sh[n], inset, line, stroke, logo, colour)
            rgba = cv2.resize(rgba, (round(rgba.shape[1] * k), round(rgba.shape[0] * k)), interpolation=cv2.INTER_AREA)
            cv2.imwrite(str(out / f"{n}.webp"), rgba, [cv2.IMWRITE_WEBP_QUALITY, 92])
            digits[n] = dict(w=rgba.shape[1], h=rgba.shape[0], src=f"/kit/dorsal/{kit}/{n}.webp")
        index["kits"][kit] = dict(digits=digits)
    (CLUB / "public" / "kit" / "dorsal.json").write_text(json.dumps(index, separators=(",", ":")))
    print("chiffres ok · hauteur d'un chiffre droit", HEIGHT, "· trait", round(stroke * k), "· filet à", round(inset * k))


if __name__ == "__main__":
    main()
