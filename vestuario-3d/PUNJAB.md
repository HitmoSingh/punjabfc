# Vestiaire 3D · Punjab F.C.

Le club est dans `clubs/punjab/`. C'est le club par défaut : `npm run dev` ouvre directement le Punjab.

## Mettre en ligne sur le site Next.js

Ce dossier est rangé dans le site Next.js (`fc-punjab-next/vestuario-3d/`). Depuis la racine du site :

```bash
npm run vestiaire     # compile le vestiaire et le copie dans public/vestiaire
npm run dev           # http://localhost:3000/maillots
```

Il faut Node 22 ou plus. Relance `npm run vestiaire` après chaque changement d'effectif ou de stats, puis déploie le site comme d'habitude : le dossier `public/vestiaire` part avec lui.

- `/maillots` : le vestiaire sous le menu du site
- `/vestiaire` : le vestiaire en plein écran (c'est cette adresse que donnent les boutons « Partager »)

Pour changer de domaine : `SITE=https://ton-domaine.fr npm run vestiaire`, et `site` dans `clubs/punjab/club.json`.

## Ce qu'il faut mettre à jour

| Quoi | Fichier |
| --- | --- |
| Joueurs (numéro, nom floqué, poste, photo) | `clubs/punjab/squad.ts` |
| Stats de la saison | `clubs/punjab/stats.ts` |
| Textes, bandeau défilant, prochain match de la vidéo | `clubs/punjab/club.json` |
| Couleurs de l'interface | `clubs/punjab/theme.css` |

Les photos des joueurs viennent du site Next (`/images/players/…`). Elles s'affichent donc sur le site, mais pas avec `npm run dev` dans ce dossier seul.

## Maillots, flocage et écusson

Tout est tiré des maquettes du club, rangées dans `clubs/punjab/fotos/` : `maillot.png` (kit jaune, face et dos, avec la planche de chiffres), `gardien.png` (kit violet) et `logo.png` (écusson HD).

- **Textures 3D** (`public/kit/*-front.webp`, `*-back.webp`) : chaque maquette est déformée pour épouser le patron du modèle 3D à manches courtes, qui sert aux deux équipements. Le nom et le numéro de la maquette sont effacés du dos, l'écusson de poitrine est remplacé par le logo HD, et le dessus des manches est peint : emblème sur la manche droite, drapeau français au poignet gauche.
- **Chiffres** (`public/kit/dorsal/`) : le dessin de la planche, avec le filet intérieur et le petit écusson à la base. Noirs sur le maillot jaune, jaunes sur le gardien. Le 0, absent de la planche, a été dessiné dans le même style.
- **Nom floqué** : « PUNJAB F.C. » au-dessus du numéro, comme sur le vrai maillot, dans une police Roboto (OFL) réglée sur la maquette. Pour floquer le surnom de chaque joueur à la place, change `FLOCAGE` dans `squad.ts`.

Pour tout régénérer après un changement de maquette (Python avec numpy, opencv, scipy, pillow et fonttools) :

```bash
python3 tools/punjab/kit_mockup.py --src clubs/punjab/fotos campo portero   # textures 3D
python3 tools/punjab/digits.py --src clubs/punjab/fotos                     # chiffres
python3 tools/punjab/font.py                                               # police du nom (Roboto variable en argument)
python3 tools/punjab/brand.py --logo clubs/punjab/fotos/logo.png            # écusson, icônes, logotype, images de partage
```

Les points de repère de chaque maquette (encolure, poignets, ourlet, flocage) sont en haut de `kit_mockup.py`. Si une nouvelle maquette n'a pas le même cadrage, il faut les ajuster.

## Commande de maillot

Le Punjab n'a pas de boutique en ligne : « Commander ce maillot » ouvre `/contact` avec le sujet et le message déjà remplis (nom, numéro, taille). Tailles et textes dans `club.json` → `store`.
