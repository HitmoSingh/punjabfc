"""Textures 3D des maillots Punjab F.C. à partir des maquettes (vue de face et vue de dos).

Le modèle 3D (public/models/camiseta-campo.glb, manches courtes) garde son patron : chaque maquette
est déformée (thin plate spline sur le contour) pour épouser la silhouette de ce patron dans la
texture, puis :
  - le nom et le numéro de la maquette sont effacés du dos : le site les floque lui-même ;
  - l'écusson de poitrine est remplacé par le logo HD ;
  - les bandes du dessus des manches (vues ni de face ni de dos) sont peintes : manche, bord-côte,
    emblème du Punjab sur la manche droite, drapeau français sur la manche gauche.

    python tools/punjab/kit_mockup.py --src <dossier des maquettes> [--debug <dossier>]

Le dossier des maquettes contient : maillot.png (kit de champ, face + dos), gardien.png,
logo.png (écusson HD). Besoin de numpy, opencv, scipy et pillow.
"""
import argparse
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import binary_fill_holes, distance_transform_edt

sys.path.insert(0, str(Path(__file__).parent))
from glb import uv_masks  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
CLUB = ROOT / "clubs" / "punjab"
MODEL = CLUB / "public" / "models" / "camiseta-campo.glb"
W, H = 1600, 2070  # texture : recorte de la foto de référence × 2
CROP = dict(x=50, y=45, w=800, h=1035)
PPM = 1281.3 * 2  # px de texture par mètre

# Points clés de la silhouette du patron, dans la texture :
# [encolure G, poignet ext. G, poignet int. G, bas G, bas D, poignet int. D, poignet ext. D, encolure D]
TARGET = {
    "front": [(596, 92), (108, 852), (394, 868), (340, 1946), (1294, 1930), (1220, 876), (1514, 856), (986, 80)],
    "back": [(586, 70), (40, 864), (354, 902), (384, 1906), (1278, 1888), (1254, 870), (1546, 840), (974, 58)],
}

KITS = {
    "campo": dict(
        file="maillot.png",
        front=dict(box=(30, 30, 590, 700), hem=683, pts=[(229, 55), (49, 296), (142, 321), (164, 683), (480, 683), (475, 311), (569, 305), (399, 58)],
                   crest=dict(c=(402, 200), r=32)),
        back=dict(box=(900, 30, 1470, 700), hem=683, pts=[(1099, 54), (920, 296), (1016, 319), (1011, 683), (1345, 683), (1353, 324), (1449, 305), (1251, 54)],
                  name=(1040, 190, 1332, 242), number=(1122, 255, 1248, 446),
                  # flocage de la maquette, au pixel : « PUNJAB F.C. » (hauteur des capitales) et le 7
                  name_text=(1047, 198, 1325, 231), number_text=(1128, 262, 1241, 436)),
        sleeve=(28, 28, 30), cuff=(246, 176, 26), emblem=(240, 176, 30),
        emblem_src=dict(file="maillot.png", box=(50, 210, 105, 275)),
    ),
    "portero": dict(
        file="gardien.png",
        front=dict(box=(0, 20, 560, 680), hem=664, pts=[(201, 42), (22, 292), (117, 304), (131, 664), (450, 664), (445, 298), (539, 289), (370, 44)],
                   crest=dict(c=(372, 186), r=32)),
        back=dict(box=(870, 20, 1440, 680), hem=664, pts=[(1084, 42), (889, 292), (987, 306), (998, 664), (1321, 664), (1326, 314), (1420, 298), (1217, 42)],
                  name=(1014, 186, 1304, 233), number=(1098, 246, 1186, 448),
                  name_text=(1020, 192, 1297, 226), number_text=(1107, 254, 1176, 440)),
        ink="yellow",  # flocage jaune sur fond sombre (pour l'effacer)
        sleeve=(20, 20, 23), cuff=None, emblem=(244, 182, 36),
        emblem_src=dict(file="gardien.png", box=(22, 192, 80, 258)),
    ),
}


# ------------------------------------------------------------------------------------ silhouettes
def bg_color(img):
    edge = np.r_[img[0], img[-1], img[:, 0], img[:, -1]]
    return np.median(edge, axis=0)


def shirt_mask(img, box, hem):
    """Maillot sur le fond gris clair de la maquette : tout ce qui s'en distingue, coupé à l'ourlet."""
    x0, y0, x1, y1 = box
    sub = img[y0:y1, x0:x1]
    hsv = cv2.cvtColor(sub, cv2.COLOR_BGR2HSV)
    bg = bg_color(img).astype(np.float32)
    diff = np.abs(sub.astype(np.float32) - bg).max(axis=2)
    m = ((diff > 28) | (hsv[..., 1] > 60)).astype(np.uint8)
    m[hem - y0 :] = 0
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(m)
    m = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    # fermeture large : comble la fente de fond entre manche et buste (bras légèrement écarté sur la
    # maquette), que le patron n'a pas ; elle sera remplie avec le tissu voisin
    m = cv2.copyMakeBorder(m, 30, 30, 30, 30, cv2.BORDER_CONSTANT, value=0)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))[30:-30, 30:-30]
    m = binary_fill_holes(m).astype(np.uint8)
    m[hem - y0 :] = 0
    full = np.zeros(img.shape[:2], np.uint8)
    full[y0:y1, x0:x1] = m
    return full


def collar_inside(img, mask, left, right):
    """Intérieur du col visible de face (dos du maillot vu par l'encolure) : il ne fait pas partie du devant."""
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    light = ((hsv[..., 1] < 60) & (hsv[..., 2] > 120)).astype(np.uint8)
    zone = np.zeros_like(light)
    zone[left[1] - 5 : left[1] + 140, left[0] + 4 : right[0] - 4] = 1
    light &= zone & mask
    light = cv2.morphologyEx(light, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, lab, st, _ = cv2.connectedComponentsWithStats(light)
    if n < 2:
        return np.zeros_like(light)
    inside = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    inside = binary_fill_holes(inside).astype(np.uint8)
    # jusqu'au bord haut : l'encolure s'ouvre vers le haut
    ys, xs = np.nonzero(inside)
    for x in np.unique(xs):
        col = ys[xs == x]
        inside[: col.max() + 1, x] = np.maximum(inside[: col.max() + 1, x], mask[: col.max() + 1, x])
    return inside


def contour(mask):
    cnts, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cnts, key=cv2.contourArea)[:, 0, :].astype(np.float64)
    # sens trigonométrique à l'écran (vers le bas à gauche, puis à droite) : aire signée positive
    area = 0.5 * np.sum(c[:, 0] * np.roll(c[:, 1], -1) - np.roll(c[:, 0], -1) * c[:, 1])
    return c if area > 0 else c[::-1].copy()


def snap(c, pts):
    return [int(np.argmin(((c - np.array(p)) ** 2).sum(axis=1))) for p in pts]


def arc(c, i, j):
    n = len(c)
    return c[[(i + k) % n for k in range((j - i) % n + 1)]]


def resample(line, n):
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))]
    t = np.linspace(0, d[-1], n + 1)
    return np.c_[np.interp(t, d, line[:, 0]), np.interp(t, d, line[:, 1])]


def oriented(c, keys):
    """Contour parcouru dans l'ordre des points clés (un seul tour)."""
    for cc in (c, c[::-1].copy()):
        i = snap(cc, keys)
        if sum((i[(a + 1) % len(i)] - i[a]) % len(cc) for a in range(len(i))) == len(cc):
            return cc, i
    raise ValueError("points clés dans le désordre")


def correspondences(c_src, k_src, c_dst, k_dst, step=12):
    c_src, i_s = oriented(c_src, k_src)
    c_dst, i_d = oriented(c_dst, k_dst)
    src, dst = [], []
    for a in range(len(i_s)):
        b = (a + 1) % len(i_s)
        line_d = arc(c_dst, i_d[a], i_d[b])
        line_s = arc(c_src, i_s[a], i_s[b])
        n = max(4, int(np.linalg.norm(np.diff(line_d, axis=0), axis=1).sum() / step))
        src.append(resample(line_s, n)[:-1])
        dst.append(resample(line_d, n)[:-1])
    return np.vstack(src), np.vstack(dst)


def rows(mask, keys, rows=14, cols=9):
    """Points intérieurs rangée par rangée (même proportion de hauteur et de largeur dans les deux
    silhouettes) : les lignes horizontales de la maquette (sponsor, épaules) restent horizontales."""
    top = (keys[0][1] + keys[-1][1]) / 2
    bottom = (keys[3][1] + keys[4][1]) / 2
    armpit = max(keys[2][1], keys[5][1])
    out = []
    for v in np.linspace(0.16, 0.93, rows):
        y = int(round(top + v * (bottom - top)))
        xs = np.nonzero(mask[y])[0]
        if not len(xs):
            continue
        # au-dessus des aisselles, la largeur du buste (entre les aisselles), pas celle des manches
        x0, x1 = (keys[2][0], keys[5][0]) if y < armpit + 15 else (xs.min(), xs.max())
        for u in np.linspace(0.12, 0.88, cols):
            out.append((x0 + u * (x1 - x0), y))
    return np.array(out, np.float64)


# ------------------------------------------------------------------------------------ images
def bleed(img, keep):
    """Les pixels hors de `keep` prennent la couleur du pixel gardé le plus proche."""
    _, (iy, ix) = distance_transform_edt(~keep, return_indices=True)
    return img[iy, ix]


def maps(tps, size, step=4):
    """Pour chaque pixel de la texture, le point de la maquette qui lui correspond."""
    w, h = size
    gx, gy = np.meshgrid(np.arange(0, w + step, step), np.arange(0, h + step, step))
    m = tps(np.c_[gx.ravel(), gy.ravel()]).astype(np.float32)
    mx = cv2.resize(m[:, 0].reshape(gx.shape), (gx.shape[1] * step, gx.shape[0] * step), interpolation=cv2.INTER_LINEAR)[:h, :w]
    my = cv2.resize(m[:, 1].reshape(gx.shape), (gx.shape[1] * step, gx.shape[0] * step), interpolation=cv2.INTER_LINEAR)[:h, :w]
    return mx, my


def locate(mx, my, inside, pts):
    """Où tombe dans la texture chaque point de la maquette (inverse de la carte utilisée)."""
    out = []
    for px, py in pts:
        d = (mx - px) ** 2 + (my - py) ** 2
        d[~inside] = np.inf
        y, x = np.unravel_index(np.argmin(d), d.shape)
        out.append((float(x), float(y)))
    return np.array(out)


def warp(img, mx, my):
    big = cv2.resize(img, None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)
    out = cv2.remap(big, mx * 4 + 1.5, my * 4 + 1.5, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    blur = cv2.GaussianBlur(out, (0, 0), 2.2)
    return cv2.addWeighted(out, 1.35, blur, -0.35, 0)


def paste_rgba(dst, rgba, cx, cy, size):
    """Colle une image RGBA (BGRA) centrée en (cx, cy), à la taille `size` (côté le plus long)."""
    h, w = rgba.shape[:2]
    k = size / max(h, w)
    im = cv2.resize(rgba, (max(1, round(w * k)), max(1, round(h * k))), interpolation=cv2.INTER_AREA)
    x0, y0 = round(cx - im.shape[1] / 2), round(cy - im.shape[0] / 2)
    a = im[..., 3:4].astype(np.float32) / 255
    roi = dst[y0 : y0 + im.shape[0], x0 : x0 + im.shape[1]]
    roi[:] = (roi * (1 - a) + im[..., :3] * a).astype(np.uint8)


def erase(img, boxes, ink_kind="dark"):
    """Efface nom et numéro de la maquette en reconstituant le tissu. Encre sombre sur le jaune
    (champ) ou jaune sur le noir et violet (gardien)."""
    out = img.copy()
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    for x0, y0, x1, y1 in boxes:
        m = np.zeros(img.shape[:2], np.uint8)
        sub = hsv[y0:y1, x0:x1]
        if ink_kind == "yellow":
            ink = ((sub[..., 0] > 10) & (sub[..., 0] < 40) & (sub[..., 1] > 90) & (sub[..., 2] > 110)).astype(np.uint8)
            ink = cv2.morphologyEx(ink, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))  # le filet noir du chiffre aussi
        else:
            ink = ((sub[..., 2] < 175) | (sub[..., 1] < 140)).astype(np.uint8)
        m[y0:y1, x0:x1] = ink
        m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
        out = cv2.inpaint(out, m, 9, cv2.INPAINT_TELEA)
        # lisse la zone reconstituée pour qu'il n'en reste pas de taches
        soft = cv2.GaussianBlur(out, (0, 0), 4)
        a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3)[..., None]
        out = (out * (1 - a) + soft * a).astype(np.uint8)
    return out


def emblem_from(img, box, color):
    """Emblème de manche (carte du Punjab) : pixels jaunes sur la manche noire, en RGBA net."""
    x0, y0, x1, y1 = box
    sub = img[y0:y1, x0:x1]
    hsv = cv2.cvtColor(sub, cv2.COLOR_BGR2HSV)
    a = np.clip((hsv[..., 1].astype(np.float32) - 60) / 80, 0, 1) * np.clip((hsv[..., 2].astype(np.float32) - 90) / 80, 0, 1)
    a = cv2.resize(a, None, fx=10, fy=10, interpolation=cv2.INTER_CUBIC)
    a = cv2.GaussianBlur(a, (0, 0), 6)
    a = np.clip((a - 0.5) * 6 + 0.5, 0, 1)
    ys, xs = np.nonzero(a > 0.05)
    a = a[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
    rgba = np.zeros(a.shape + (4,), np.uint8)
    rgba[..., :3] = color[::-1]
    rgba[..., 3] = (a * 255).astype(np.uint8)
    return rgba


def french_flag(w, h):
    f = np.zeros((h, w, 4), np.uint8)
    t = w // 3
    f[:, :t] = (164, 85, 0, 255)  # bleu (BGR)
    f[:, t : 2 * t] = (245, 245, 245, 255)
    f[:, 2 * t :] = (53, 41, 239, 255)  # rouge
    return f


# ------------------------------------------------------------------------------------ assemblage
def build(kit, cfg, src_dir, dbg=None):
    img = cv2.imread(str(src_dir / cfg["file"]))
    targets = uv_masks(MODEL, W, H)
    logo = cv2.imread(str(src_dir / "logo.png"), cv2.IMREAD_UNCHANGED)
    result, fwd_maps = {}, {}
    for side in ("front", "back"):
        sc = cfg[side]
        mask = shirt_mask(img, sc["box"], sc["hem"])
        fabric = mask.copy()
        if side == "front":
            fabric &= 1 - collar_inside(img, mask, sc["pts"][0], sc["pts"][-1])
            fabric = binary_fill_holes(cv2.morphologyEx(fabric, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))).astype(np.uint8)
        source = img.copy()
        if side == "back":
            source = erase(source, [sc["name"], sc["number"]], cfg.get("ink", "dark"))
        # bord de la maquette mélangé au fond, et fond resté pris dans la silhouette (aisselles) :
        # on le remplace par le tissu voisin
        near_edge = distance_transform_edt(fabric) < 25
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        bgish = ((np.abs(img.astype(np.float32) - bg_color(img)).max(axis=2) < 30) | ((hsv[..., 1] < 45) & (hsv[..., 2] > 140))) & near_edge
        source = bleed(source, (cv2.erode(fabric, np.ones((5, 5), np.uint8)) > 0) & ~bgish)
        tgt = targets[side]
        c_src, c_dst = contour(fabric), contour(tgt)
        s, d = correspondences(c_src, sc["pts"], c_dst, TARGET[side])
        s = np.vstack([s, rows(fabric, sc["pts"])])
        d = np.vstack([d, rows(tgt, TARGET[side])])
        tps = RBFInterpolator(d, s, kernel="thin_plate_spline", smoothing=1.0)
        mx, my = maps(tps, (W, H))
        tex = warp(source, mx, my)
        tex = bleed(tex, cv2.erode(tgt, np.ones((5, 5), np.uint8)) > 0)
        fwd = lambda pts, mx=mx, my=my, tgt=tgt: locate(mx, my, tgt > 0, pts)  # noqa: E731
        if side == "front" and sc.get("crest"):
            cc, r0 = sc["crest"]["c"], sc["crest"]["r"]
            c, top, bot = fwd([cc, (cc[0], cc[1] - r0), (cc[0], cc[1] + r0)])
            paste_rgba(tex, logo, c[0], c[1], np.linalg.norm(bot - top) * 1.06)
        result[side], fwd_maps[side] = tex, fwd
        if dbg:
            v = cv2.cvtColor(fabric * 255, cv2.COLOR_GRAY2BGR)
            for p in s.astype(int):
                cv2.circle(v, tuple(p), 1, (0, 0, 255), -1)
            cv2.imwrite(str(dbg / f"{kit}-{side}-src.png"), v)
    paint_strips(result["front"], targets["strips"], cfg, img)
    return result, fwd_maps


def paint_strips(tex, strips, cfg, img):
    """Dessus des manches : bande 0 = manche gauche du joueur (drapeau), bande 1 = manche droite (emblème).
    Le poignet est en bas de chaque bande."""
    band = round(0.022 * PPM)
    for i, st in enumerate(strips):
        m = 10
        x0, y0, x1, y1 = st["x"] - m, st["y"] - m, st["x"] + st["w"] + m, st["y"] + st["h"] + m
        tex[y0:y1, x0:x1] = cfg["sleeve"][::-1]  # BGR
        noise = np.random.default_rng(i).normal(0, 2.0, (y1 - y0, x1 - x0, 1))
        tex[y0:y1, x0:x1] = np.clip(tex[y0:y1, x0:x1] + noise, 0, 255).astype(np.uint8)
        cuff_top = st["y"] + st["h"] - band
        if cfg.get("cuff"):
            tex[cuff_top:y1, x0:x1] = cfg["cuff"][::-1]
        cx = st["x"] + st["w"] / 2
        if i == 0:
            fw, fh = round(0.045 * PPM), band
            paste_rgba(tex, french_flag(fw, fh), cx + st["w"] * 0.18, cuff_top + band / 2, fw)
        elif cfg.get("emblem_src"):
            e = cfg["emblem_src"]
            src = img if e["file"] == cfg["file"] else cv2.imread(str(SRC_DIR / e["file"]))
            paste_rgba(tex, emblem_from(src, e["box"], cfg["emblem"]), cx, cuff_top - 0.07 * PPM, 0.085 * PPM)


SRC_DIR = None


def main():
    global SRC_DIR
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True)
    ap.add_argument("--debug")
    ap.add_argument("kits", nargs="*", default=["campo"])
    a = ap.parse_args()
    SRC_DIR = Path(a.src)
    dbg = Path(a.debug) if a.debug else None
    if dbg:
        dbg.mkdir(parents=True, exist_ok=True)
    out = {}
    for kit in a.kits:
        tex, fwd = build(kit, KITS[kit], SRC_DIR, dbg)
        for side, t in tex.items():
            cv2.imwrite(str(CLUB / "public" / "kit" / f"{kit}-{side}.webp"), t, [cv2.IMWRITE_WEBP_QUALITY, 92])
        # position du flocage de la maquette dans la texture de dos → réglages du lettrage
        b = KITS[kit]["back"]
        f = fwd["back"]
        photo = lambda p: [round(p[0] / 2 + CROP["x"], 1), round(p[1] / 2 + CROP["y"], 1)]  # noqa: E731
        out[kit] = {}
        for key in ("name_text", "number_text"):
            x0, y0, x1, y1 = b[key]
            l, r, t, bt = f([(x0, (y0 + y1) / 2), (x1, (y0 + y1) / 2), ((x0 + x1) / 2, y0), ((x0 + x1) / 2, y1)])
            out[kit][key] = dict(left=photo(l), right=photo(r), top=photo(t), bottom=photo(bt))
        print(kit, "ok", json.dumps(out[kit]))
    if dbg:
        (dbg / "lettering.json").write_text(json.dumps(out, indent=1))


if __name__ == "__main__":
    main()
