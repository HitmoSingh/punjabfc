# Punjab F.C. · site du club

Site du Punjab Football Club (Paris, fondé en 2015). Instagram : @punjabfc.paris.
Le propriétaire (Mohit) travaille en français : réponds en français. **Le site, lui, est en anglais** (un sélecteur de langue viendra plus tard).

## Stack
- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Three.js.
- Pages : `/` (home), `/achievements`, `/team` et `/team/[slug]`, `/story`, `/contact`, `/maillots`.
- Données joueurs : `app/data/players.ts`.
- Couleurs : fond `#05070b`, or `#f2a321`, surfaces `#10141d`. Nom du club : toujours « Punjab F.C. » (pas « FC Punjab »).
- `next.config.ts` : `devIndicators: false` et rewrites `/vestiaire` → `public/vestiaire/.../index.html`.
- Hébergement : pas encore décidé. Le code n'est pas encore sur GitHub (dépôt **privé** obligatoire, voir licence ci-dessous).

## Vestiaire 3D (`vestuario-3d/`)
Projet Astro acheté à Bellostas Studio, adapté au Punjab. Guide complet : `vestuario-3d/PUNJAB.md`.
- `npm run vestiaire` (à la racine du site) le compile dans `public/vestiaire`, affiché sur `/maillots` (iframe) et `/vestiaire`.
- Club : `vestuario-3d/clubs/punjab/` (`club.json`, `squad.ts`, `stats.ts`, `kit.json`, `theme.css`).
- Licence : code non redistribuable, **jamais dans un dépôt public**. Le crédit Bellostas a été retiré du pied de page (autorisé).
- Interface du vestiaire encore en français : à passer en anglais.
- Maillots générés depuis les maquettes (`clubs/punjab/fotos/`) par `tools/punjab/kit_mockup.py`, `digits.py`, `font.py`, `brand.py`.

### Défauts connus du vestiaire (en attente d'éléments du club)
- Flocage pas conforme : nom en Roboto (approximation), chiffres redessinés depuis une image basse définition. Attendus : police du nom et des numéros, mesures en cm.
- Col : modèle 3D à col rond, le vrai maillot est en V. Solution rapide possible : dessiner le V dans la texture. Solution exacte : nouveau modèle (photos face/dos/côté + Blender, `tools/kit/`).
- Emblème « carte du Punjab » sur la manche droite : basse définition. Attendu : fichier SVG/PNG HD et position.
- Drapeau français visible aux deux poignets : il ne doit être qu'à gauche.

## Faits du club (sources : SportEasy et Instagram, déc. 2026)
- Fondé en 2015 (confirmé par SportEasy). 14 trophées, dont 2 en 2025/26.
- Bilan officiel 2025/26 : 38 matchs, 315 buts, 153 passes décisives, 61 % de victoires.
- Organise le Desi Football Tournament (DFT) : 4e édition le 8 août 2026, Stade Henri Wallon, Bobigny.
- Tournoi à Amsterdam en août 2026. Saison 2026/27 en FSGT (présaison finie sur 14-3 contre Real Dugny).
- Partenaires : ARCELEC (maillot, devant), Airisflow.com (dos), IamDesiMag (média DFT 2026).
- Devises : « Together We Roar », « Punjab to Paris », « Pride. Identity. Heritage. »
- La home (`app/page.tsx`) a été réécrite avec ces faits. Images peut-être encore issues de la maquette Figma : `elite-player.jpg`, `team-hero.png`.

## Chantier en cours : liaison SportEasy → site
SportEasy n'a pas d'API publique. Choix retenu : **un robot Playwright** qui se connecte et récupère les exports.

### Parcours repéré
- Connexion : `https://app.sporteasy.net/fr/login/`, champs « Email » et « Mot de passe », bouton « Se connecter ». Pas de code de vérification.
- Club « Punjab FC », 2 équipes :
  - Fc Punjab : `https://fc-punjab1.sporteasy.net`
  - MondayAssos : `https://punjab-fc-mondayassos.sporteasy.net`
- Stats joueurs : `/stats/all/players`, sélecteur de saison (2026-2027 en cours), bouton « Exporter » (icône à droite du filtre « Filtrer par : Joueur »).
- Stats équipe : `/stats/all/team` (pas d'export). Calendrier et scores : `/calendar/`. Lien iCal disponible via le bouton de synchronisation du calendrier.

### Format de l'export
`stats_<équipe>_category_all_season_2026-2027-1_role_all.xlsx`, une feuille, une ligne par joueur. Colonnes :
Nom, Prénom, Matchs joués, Matchs gagnés, Matchs nuls, Matchs perdus, Buts, Passes décisives, Star du match, Note moyenne, Note max, Note min, Cartons jaunes, Cartons rouges, Cartons blancs, Cartons bleus.
- Casse des noms irrégulière (« SINGH » / « Singh »), nom « . » possible.
- Note moyenne 0 avec Note max vide = joueur non noté → afficher « – ».
- Noms différents entre SportEasy et `players.ts` (Keerthis/Keertis, Sukha/Sukhdeep, Rehan Afridi/Mattu…) → table de correspondance.
- Joueurs SportEasy absents de `players.ts` (Guptfauj, Karan Gouss, Mickael Lis…). **À décider** : SportEasy fait foi pour l'effectif, ou le site garde sa liste.

### État (12/12/2026)
Robot écrit : `scripts/sporteasy/` (`index.ts` robot, `parse-export.ts` lecture xlsx, `ical.ts` calendrier, `aliases.ts` correspondance des noms, `types.ts` format des données). Sortie : `app/data/sporteasy/{fc-punjab,mondayassos,meta}.json`.
- `npm run sporteasy` (options `--headed`, `--debug` → `.sporteasy-debug/`, `--from-files <dossier>` sans connexion).
- `npm run sporteasy:schedule` installe la tâche launchd (8 h et 23 h 30), `-- --remove` la retire.
- Testé hors ligne sur un vrai export Fc Punjab. **Pas encore testé en ligne** (pas d'identifiants) : sélecteurs de connexion, bouton Exporter et lien iCal à vérifier au premier lancement avec `--headed --debug`. Format des intitulés iCal (score, ordre des équipes) supposé, à confirmer.
- « Lokmaan Afridi » = `luqman-muhammad` : correspondance supposée, à confirmer.

### Plan
1. Script `npm run sporteasy` (Playwright) : connexion, export des 2 équipes, récupération des matchs et scores, écriture dans `app/data/sporteasy/*.json`.
2. Identifiants dans `.env.local` (`SPORTEASY_EMAIL`, `SPORTEASY_PASSWORD`), jamais versionnés. Idéalement un compte SportEasy dédié au robot.
3. D'abord en local (tâche planifiée macOS), puis GitHub Actions quand le projet sera sur GitHub privé + Vercel.
4. Le robot ne casse jamais le site : en cas d'échec, il garde les dernières données valides et prévient.

## À faire ensuite : page Statistiques
Une page par équipe (Fc Punjab, MondayAssos), dans le style du site, en anglais, alimentée par les données SportEasy. Reprendre les blocs de l'onglet « Stats équipe » de SportEasy :
- bilan : matchs joués, victoires, nuls, défaites (anneaux) ;
- buts marqués et encaissés (donut) ;
- nombre de matchs selon l'écart de score (histogramme, rouge si négatif, vert si positif) ;
- score moyen marqué et encaissé ;
- 10 derniers matchs (pastilles V/N/D) ;
- meilleures et pires séries (victoires, sans défaite, défaites, sans victoire), avec leurs dates ;
- classement des joueurs : buts, passes, star du match, notes.

## Autres idées en attente
Home : prochain match et compte à rebours (iCal), derniers résultats, meilleurs buteurs, section DFT, fil Instagram, logos partenaires, vrai formulaire « Rejoindre le club ». Page Achievements : remplacer les trophées fictifs par les 14 vrais (post Instagram « trophy theatre » du 14/09/2026). Effectif : passer en anglais.
