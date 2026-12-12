"""Lecture minimale d'un .glb (sans dépendance) et silhouettes du patron dans la texture."""
import json
import struct

import cv2
import numpy as np


def load(path):
    b = open(path, "rb").read()
    n = struct.unpack("<I", b[12:16])[0]
    js = json.loads(b[20 : 20 + n])
    off = 20 + n
    ln = struct.unpack("<I", b[off : off + 4])[0]
    binv = b[off + 8 : off + 8 + ln]

    def acc(i):
        a = js["accessors"][i]
        bv = js["bufferViews"][a["bufferView"]]
        ct = {5126: "f4", 5123: "u2", 5125: "u4", 5121: "u1"}[a["componentType"]]
        nc = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}[a["type"]]
        start = bv.get("byteOffset", 0) + a.get("byteOffset", 0)
        arr = np.frombuffer(binv, dtype="<" + ct, count=a["count"] * nc, offset=start)
        return arr.reshape(a["count"], nc) if nc > 1 else arr

    return js, acc


def uv_masks(glb, w, h):
    """Panneau avant, dos et bandes du dessus des manches (triées de gauche à droite) dans une
    texture w×h ; l'atlas du modèle est avant | dos côte à côte."""
    js, acc = load(glb)
    p = js["meshes"][0]["primitives"][0]
    uv = acc(p["attributes"]["TEXCOORD_0"]).astype(np.float64)
    idx = acc(p["indices"]).reshape(-1, 3)
    pts = np.c_[uv[:, 0] * 2 * w, uv[:, 1] * h]
    atlas = np.zeros((h, 2 * w), np.uint8)
    for t in idx:
        cv2.fillPoly(atlas, [np.round(pts[t]).astype(np.int32).reshape(-1, 1, 2)], 1)
    atlas = cv2.morphologyEx(atlas, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    front, back = atlas[:, :w].copy(), atlas[:, w:].copy()
    n, lab, st, _ = cv2.connectedComponentsWithStats(front)
    order = np.argsort(-st[1:, cv2.CC_STAT_AREA]) + 1
    panel = (lab == order[0]).astype(np.uint8)
    strips = [dict(x=int(st[i, 0]), y=int(st[i, 1]), w=int(st[i, 2]), h=int(st[i, 3])) for i in order[1:] if st[i, cv2.CC_STAT_AREA] > 2000]
    strips.sort(key=lambda s: s["x"])
    nb, labb, stb, _ = cv2.connectedComponentsWithStats(back)
    ob = np.argsort(-stb[1:, cv2.CC_STAT_AREA]) + 1
    return dict(front=panel, back=(labb == ob[0]).astype(np.uint8), back_all=back, strips=strips)
