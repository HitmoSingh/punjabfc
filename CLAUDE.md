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

### État (12/12/2026) : robot fonctionnel, testé en ligne
Code : `scripts/sporteasy/` (`index.ts` robot, `parse-export.ts` lecture xlsx, `aliases.ts` correspondance des noms, `types.ts` format des données). Sortie : `app/data/sporteasy/{fc-punjab,mondayassos,meta}.json`. Échantillons d'export : `data/sporteasy-samples/`.
- `npm run sporteasy` (options `--headed`, `--debug` → `.sporteasy-debug/`, `--from-files <dossier>` sans connexion). ~1 min.
- `npm run sporteasy:schedule` installe la tâche launchd (8 h et 23 h 30), `-- --remove` la retire. Installée le 12/12/2026 (testée). Journal : `~/Library/Logs/punjab-sporteasy.log`.
- Stats joueurs : export Excel, après avoir mis le filtre « Filtrer par » sur **« Tous les rôles »** (par défaut « Joueur » → `role_3`, il manque des joueurs). Le bouton d'export est une icône sans texte : repérée par XPath (dernier bouton avant `#StatsTable`).
- Matchs et scores : **API JSON interne** `api.sporteasy.net/v2.1/teams/<id>/events/?month=&year=&web=1`, appelée avec la session du robot (pas d'iCal). IDs : Fc Punjab 3393189, MondayAssos 4117626. Saisons : `/teams/<id>/seasons/`, prendre `current: true` (les `slug_name` sont trompeurs).
- Certains matchs passés n'ont pas de score saisi dans SportEasy (`played: false`).
- « Lokmaan Afridi » = `luqman-muhammad` : correspondance supposée, à confirmer.

### Plan
1. Script `npm run sporteasy` (Playwright) : connexion, export des 2 équipes, récupération des matchs et scores, écriture dans `app/data/sporteasy/*.json`.
2. Identifiants dans `.env.local` (`SPORTEASY_EMAIL`, `SPORTEASY_PASSWORD`), jamais versionnés. Idéalement un compte SportEasy dédié au robot.
3. D'abord en local (tâche planifiée macOS), puis GitHub Actions quand le projet sera sur GitHub privé + Vercel.
4. Le robot ne casse jamais le site : en cas d'échec, il garde les dernières données valides et prévient.

## Page Statistiques (faite le 12/12/2026)
`/stats` → `/stats/fc-punjab` et `/stats/mondayassos` (lien « Stats » dans la barre de navigation). Lit `app/data/sporteasy/*.json` au moment de la compilation : après un passage du robot, il faut recompiler ou redéployer pour mettre la page à jour.
- `app/stats/lib.ts` : calculs (bilan, écarts de score, séries, meneurs). `charts.tsx` : graphiques (client). `colors.ts` : couleurs des graphiques.
- Les couleurs sont dans `colors.ts`, pas dans `charts.tsx` : une constante exportée d'un fichier `"use client"` arrive vide dans une page serveur.
- Couleurs validées pour le daltonisme : victoire `#1aa39a` (vert bleuté, pas vert pur), défaite `#e5534b`, buts marqués `#cf8516`, encaissés `#5b7cfa`. La couleur est toujours doublée par les lettres W/D/L ou des libellés.
- Matchs passés sans score saisi : non comptés, signalés sous le tableau des résultats.
- « Best avg rating » : joueurs avec au moins 7 matchs joués (`MIN_MATCHES_FOR_RATING` dans `app/stats/[team]/page.tsx`).

## Autres idées en attente
Home : prochain match et compte à rebours (iCal), derniers résultats, meilleurs buteurs, section DFT, fil Instagram, logos partenaires, vrai formulaire « Rejoindre le club ». Page Achievements : remplacer les trophées fictifs par les 14 vrais (post Instagram « trophy theatre » du 14/09/2026). Effectif : passer en anglais.
