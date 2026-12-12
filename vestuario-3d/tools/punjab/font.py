"""Police du nom floqué : Roboto (licence OFL) réglée en largeur et en graisse pour égaler le
« PUNJAB F.C. » du maillot. Sorties : fonts/punjab-flocage.woff (site), og/PunjabFlocage.ttf et
og/punjab-flocage-advances.json (images de partage).

    python tools/punjab/font.py [chemin vers Roboto[wdth,wght].ttf]
"""
import json
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
CLUB = ROOT / "clubs" / "punjab"
SRC = sys.argv[1] if len(sys.argv) > 1 else "/usr/share/fonts/truetype/google-fonts/ofl/roboto/Roboto[wdth,wght].ttf"
FAMILY = "Punjab Flocage"
AXES = {"wdth": 88, "wght": 720}
CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ0123456789 .'-"

f = instancer.instantiateVariableFont(TTFont(SRC), AXES)
opts = subset.Options()
opts.layout_features = ["kern"]
opts.name_IDs = ["*"]
sub = subset.Subsetter(opts)
sub.populate(text=CHARS)
sub.subset(f)
for rec in f["name"].names:
    if rec.nameID in (1, 4, 16):
        rec.string = FAMILY
    elif rec.nameID == 6:
        rec.string = FAMILY.replace(" ", "")
    elif rec.nameID in (2, 17):
        rec.string = "Regular"
f["OS/2"].usWeightClass = 400
(CLUB / "og").mkdir(exist_ok=True)
(CLUB / "fonts").mkdir(exist_ok=True)
f.flavor = None
f.save(CLUB / "og" / "PunjabFlocage.ttf")
f.flavor = "woff"
f.save(CLUB / "fonts" / "punjab-flocage.woff")
cmap, hmtx, upm = f.getBestCmap(), f["hmtx"], f["head"].unitsPerEm
adv = {chr(c): round(hmtx[g][0] / upm, 4) for c, g in cmap.items()}
(CLUB / "og" / "punjab-flocage-advances.json").write_text(json.dumps(adv, ensure_ascii=False, separators=(",", ":")))
print(FAMILY, "· capitales", round(f["OS/2"].sCapHeight / upm, 4), "· glyphes", len(adv))
