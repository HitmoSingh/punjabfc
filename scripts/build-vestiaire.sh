#!/usr/bin/env bash
# Compile le vestiaire 3D (projet Astro « vestuario-3d ») et le copie dans public/vestiaire.
#
#   npm run vestiaire                                      # projet dans ./vestuario-3d
#   VESTIAIRE_DIR=/chemin/vers/vestuario-3d npm run vestiaire
#   SITE=https://mon-domaine.fr npm run vestiaire          # domaine public (liens de partage)
set -euo pipefail

HERE="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${VESTIAIRE_DIR:-$HERE/vestuario-3d}"
SITE="${SITE:-https://fcpunjab.club}"

if [ ! -f "$SRC/astro.config.mjs" ]; then
  echo "Projet vestuario-3d introuvable dans $SRC (indique-le avec VESTIAIRE_DIR=…)" >&2
  exit 1
fi

cd "$SRC"
[ -d node_modules ] || npm install
CLUB=punjab BASE=/vestiaire SITE="$SITE" npm run build

rm -rf "$HERE/public/vestiaire"
cp -R "$SRC/dist" "$HERE/public/vestiaire"
echo "Vestiaire copié dans public/vestiaire → http://localhost:3000/maillots"
