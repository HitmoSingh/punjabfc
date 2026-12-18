# Punjab F.C. · site du club

Site du Punjab Football Club (Paris, fondé en 2015). Instagram : @punjabfc.paris. Email du club : engagez@punjabfc.fr.
Le propriétaire (Mohit) travaille en français : réponds en français. **Le site, lui, est en anglais** (un sélecteur de langue viendra plus tard).

## Stack
- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Three.js.
- Navbar et footer communs, rendus une seule fois dans `app/layout.tsx` ; liens dans `NAV_LINKS` (`lib/home-data.ts`, « Stats » rajouté par rapport au brief).
- Pages : `/` (home), `/achievements`, `/team` et `/team/[slug]`, `/story`, `/contact`, `/maillots`.
- Données joueurs : `app/data/players.ts`.
- Couleurs (DA du club, brief HOME.md) : fond `#050505`, or `#f9ba32` (l'ancien `#f2a321` est banni), orange `#f27c27`, bleu `#0000a7` (fond/halos uniquement ; texte bleu sur noir = `#3a4bff`), surfaces `#10141d`. Tokens et classes `.pfc-eyebrow`, `.pfc-title`, `.pfc-script` dans `app/brand.css`. Polices : Anton (titres), Montserrat (texte), Bebas Neue, Baloo Paaji 2 (gurmukhi), Yellowtail (script), chargées dans `app/layout.tsx`. Nom du club : toujours « Punjab F.C. » (pas « FC Punjab »).
- `next.config.ts` : `devIndicators: false` et rewrites `/vestiaire` → `public/vestiaire/.../index.html`.
- Hébergement : pas encore décidé. Le code n'est pas encore sur GitHub (dépôt **privé** obligatoire, voir licence ci-dessous).

## Vestiaire 3D (`vestuario-3d/`)
Projet Astro acheté à Bellostas Studio, adapté au Punjab. Guide complet : `vestuario-3d/PUNJAB.md`.
- `npm run vestiaire` (à la racine du site) le compile dans `public/vestiaire`, affiché sur `/maillots` (iframe) et `/vestiaire`.
- Club : `vestuario-3d/clubs/punjab/` (`club.json`, `squad.ts`, `stats.ts`, `kit.json`, `theme.css`).
- Licence : code non redistribuable, **jamais dans un dépôt public**. Le crédit Bellostas a été retiré du pied de page (autorisé).
- Interface du vestiaire en anglais depuis le 18/12/2026 (layout, convocation, 404, images de partage, `club.json`, postes et pieds dans `squad.ts`). Le message pré-rempli de `/contact` est aussi en anglais. Paramètre de partage du personnaliseur : `?name=` (`?nom=` encore lu).
- Dans le site (iframe de `/maillots`), l'en-tête du vestiaire masque écusson et logo (déjà dans la navbar) et affiche « The 3D Locker Room » : classes `standalone-only` / `embedded-only` dans `src/layouts/Vestuario.astro`, activées par `data-embedded` sur `<html>`. En plein écran (`/vestiaire`), en-tête complet. Saison du vestiaire : 2026/27 (`club.json`). Les stats de la fiche joueur (`stats.ts`) restent celles de 2025/26 et sont affichées comme telles (« 2025/26 season »).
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
- La home (`app/page.tsx`) a été réécrite avec ces faits. `elite-player.jpg` n'existait pas : le bloc « A season built together » a un fond graphique en attendant une vraie photo de match. `team-hero.png` vient peut-être de la maquette Figma.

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

## Formulaire de contact (`/contact`)
Envoi par le SMTP Hostinger de la boîte `engagez@punjabfc.fr` (le domaine est chez Hostinger, SPF déjà en place), vers cette même boîte, avec « Répondre à » = le visiteur. Pas de service tiers.
- `app/contact/mail.ts` (validation + envoi nodemailer), `actions.ts` (action serveur), `ContactForm.tsx` (formulaire).
- Seul `SMTP_PASSWORD` est obligatoire (`.env.local`, et à recopier dans les variables de l'hébergeur au déploiement). `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `CONTACT_TO` ont des valeurs par défaut dans `mail.ts`.
- Testé de bout en bout le 12/12/2026 : envoi accepté par Hostinger.
- Anti-spam : champ piège caché `website`. Pas de minuterie (elle bloquait de vrais visiteurs).
- Soumission par `onSubmit` + `startTransition`, pas `<form action>` : avec action, React 19 vide les champs après chaque envoi, même en cas d'erreur de saisie.
- Le vestiaire 3D pré-remplit sujet et message via `?sujet=…&taille=…`.

## Page Our Story (`/story`, réécrite le 12/12/2026 d'après le brief STORY.md)
Faits sourcés (SportEasy, Instagram). **À faire valider par le club avant la mise en ligne** (passages rédigés par interprétation) :
- origines « des mêmes familles, des mêmes gurdwaras et des mêmes rues » ;
- lecture de l'écusson (lion, ballon, tour Eiffel) ;
- effectif « first and second generation » ;
- année du trophée de Den Haag inconnue (« Abroad » dans la frise) ;
- « More than ten years » / « A decade of football » : un post Instagram parle d'« une décennie et demie ».
Le bloc « Season 2026/27 so far » est en dur (chiffres du 12/12/2026) : à brancher sur `app/data/sporteasy` (calculs dans `app/stats/lib.ts`).

## Page Achievements (`/achievements`, réécrite le 12/12/2026 d'après ACHIEVEMENTS.md)
Les 14 vrais trophées, du plus récent au plus ancien, relevés sur les plaques. Images : `public/images/trophies/<slug>.png` (la coupe rouge et or = `dft-paris-2024.png`).
- Reste à compléter : résultat du Punjab F.C. au DFT 2024 (la fiche affiche « 3rd edition ») ; relire les descriptions.
- Photos de match : remplir `gallery` du trophée. (Les anciennes images `trophy-XX-*.png` ont déjà disparu du dossier.)

## Effectif (`/team`)
En anglais depuis le 12/12/2026, y compris les données de `players.ts` (postes : Goalkeeper, Centre-back, Right-back, Left-back, Defensive/Central/Attacking midfielder, Right/Left winger, Striker ; pied : Right/Left/Both ; statut : Active/Injured/Pending). La fiche joueur affiche encore les stats 2025/26 saisies à la main.

## CSS
Défilement fluide : Lenis (`components/SmoothScroll.tsx`, monté dans `app/layout.tsx`), piloté par le ticker GSAP pour rester synchro avec ScrollTrigger. Désactivé si « mouvement réduit » ; tactile = défilement natif. Pas de `scroll-behavior: smooth` en CSS (conflit). Un bloc qui défile dans la page (modale, liste) doit porter `data-lenis-prevent`. Liens `#section` gérés par SmoothScroll (cible re-mesurée à l'arrivée) ; l'écart sous l'en-tête vient de `scroll-padding-top: 120px` (`brand.css`), ne pas ajouter d'offset.
Mobile (revu le 12/12/2026, testé à 360 et 390 px) : grands titres toujours en taille responsive (ex. `text-[34px] sm:text-[46px] lg:text-[54px]`), jamais une taille fixe > 36 px seule ; grilles à une colonne sur mobile avec `grid-cols-1` et `min-w-0` sur les enfants (sinon un mot long élargit la colonne). En-tête : 82 px, 72 px une fois la page défilée.
Titres « Punjab to Paris » (home et Our Story) : « Punjab » écrit ਪੰਜਾਬ en or, police Baloo Paaji 2 (`var(--font-baloo)`, `tracking-normal`, ne jamais découper le mot lettre par lettre), « Paris » en `#3a4bff`, `aria-label` en anglais sur le titre.
Dans `app/globals.css`, les règles de base (`a { color: inherit }`…) doivent rester dans `@layer base`. Écrites hors couche, elles écrasent les classes Tailwind 4 (`text-white` sur un lien était ignoré : bouton noir sur noir).

## Home animée (`/`, intégrée le 18/12/2026 d'après HOME.md)
Sections dans `components/home/`, animations GSAP + ScrollTrigger dans `HomeMotion.tsx` (dernier enfant de `<main className="pfc-home">`, sections créées **dans l'ordre de la page**, sinon vides au scroll), styles dans `app/home.css`, médias dans `public/home/`. Contenu modifiable dans `lib/home-data.ts` : `NEXT_MATCH` (null = « to be announced »), `DFT_NEXT`, `TEAMS` (chiffres SportEasy en dur au 12/12/2026, à brancher sur `app/data/sporteasy`). Vidéos scrubbées : encoder avec `-g 1` (voir brief). Responsive home vérifié le 18/12/2026 (360 à 1440 px) : la section écusson est épinglée, donc sur mobile/tablette elle doit tenir sur un écran (écusson réduit, seul l'élément actif affiche son texte, règles `@media(max-width:860px)` de `home.css`) ; points de navigation latéraux masqués sous 1024 px ; chiffres de la saison en 1/2/4 colonnes. Étagère des trophées (`TrophyShelf`) : 4 colonnes (2 sur mobile), sans décalage au défilement (il faisait flotter les coupes au-dessus de la ligne).

## Autres idées en attente
Home : prochain match et compte à rebours (iCal), derniers résultats, meilleurs buteurs, section DFT, fil Instagram, logos partenaires, vrai formulaire « Rejoindre le club ».
