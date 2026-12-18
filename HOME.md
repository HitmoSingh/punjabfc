# Punjab F.C. · Nouvelle home animée + navbar et footer communs · brief pour Claude Code

## Mission

1. Remplacer la home (`app/page.tsx`) par la home animée validée dans le prototype « Punjab F.C. · Animated home ».
2. Rendre **la navbar et le footer communs à tout le site** : ils sont rendus une seule fois dans `app/layout.tsx`.
3. Appliquer la **direction artistique (DA) du club** : palette, typographies, motifs. Elle est définie ci-dessous et dans `app/brand.css`.

Le site reste en **anglais**. Ne rien inventer : les contenus non connus (prochain match, date et lieu du DFT 2027) restent « to be announced » dans `lib/home-data.ts`.

Le zip `punjab-home-v3.zip` contient tous les fichiers ci-dessous, déjà rangés comme dans le projet. Le code complet est aussi recopié en fin de document.

---

## 1 · Direction artistique Punjab F.C.

Sources : planches du club « Logo breakdown », « Color scheme » et « Logo color variations ».

### Palette officielle

| Nom | Hex | Rôle sur le site | Mots du club |
|---|---|---|---|
| Punjab Gold | `#F9BA32` | Couleur principale : 2e ligne des titres, boutons, page active de la nav, victoires | Heritage · Pride · Radiance |
| Punjab Orange | `#F27C27` | Accent : barre verticale des titres, coups de pinceau, défaites, dégradés | Passion · Courage · Unity |
| Royal Blue | `#0000A7` | Halos et dégradés de fond. Sur fond noir, pour du texte ou de petits éléments, utiliser `#3A4BFF` (`--blue2`), sinon c'est illisible | Strength · Discipline · Resilience |
| Pure White | `#FFFEFE` | Texte principal, 1re ligne des titres | Unity · Clarity · Togetherness |
| Fond | `#050505` | Fond de page, noir profond | — |

- **Filet signature** : dégradé orange → or → bleu (`--brand`). On le trouve sous les petits intitulés, en haut du footer et dans la barre de progression du scroll (navbar).
- **Ancien or** : `#f2a321` est remplacé partout par `#f9ba32` (voir étape 4).

### Typographies (chargées par `next/font` dans `app/layout.tsx`)

| Usage | Police | Variable CSS |
|---|---|---|
| Grands titres, chiffres, nom du club | **Anton**, en capitales | `--font-anton` |
| Texte courant, boutons, intitulés | **Montserrat** (400 à 800) | `--font-montserrat` |
| Sous-titres type « THE LION » | **Bebas Neue** | `--font-bebas` |
| ਪੰਜਾਬ (gurmukhi) | **Baloo Paaji 2**, 800 | `--font-baloo` |
| Signature « #TogetherWeRoar » | **Yellowtail** (script) | `--font-script` |

### Motifs et règles

- **Titres de section** : 1re ligne en blanc, 2e ligne en or, avec une barre verticale orange → or à gauche. Classe `.pfc-title` (avec un `<span>` pour la ligne or).
- **Petits intitulés** : capitales, interlettrage très large (0.42em), suivis du filet signature. Classe `.pfc-eyebrow`.
- **Signature** : « #TogetherWe**Roar** » en script, avec « Roar » en or. Classe `.pfc-script`.
- **Coups de pinceau orange** dans les coins (`public/home/brush-*.png`), découpés dans les planches du club.
- **Devise** : « Our roots · Our city · Our team ».
- **Écusson** : lion (fierté, héritage punjabi), étoiles (ambitions), ballon (mouvement, passion), tour Eiffel (racines parisiennes), « Punjab » en gurmukhi dans la tour, croissants orange et bleu.
- **Gurmukhi** : ne jamais découper ਪੰਜਾਬ lettre par lettre (animation, `split`…). Les signes de voyelle se détacheraient de leurs consonnes. Toujours l'animer comme une ligne entière.
- **Mouvement** : tout est coupé si l'utilisateur a activé « réduire les animations » (`prefers-reduced-motion`). Les vidéos ont alors des contrôles.
- **À ne pas faire** : texte en `#0000A7` sur fond noir, or `#f2a321`, titres sans la barre orange sur la home, fausses dates.

Les classes `.pfc-eyebrow`, `.pfc-title` et `.pfc-script` (dans `app/brand.css`) sont réutilisables sur les autres pages pour harmoniser tout le site.

---

## 2 · Architecture

```
app/
  layout.tsx          ← polices + <Navbar/> + {children} + <Footer/> (communs à TOUTES les pages)
  brand.css           ← NOUVEAU · tokens de la DA, classes réutilisables, styles du footer
  page.tsx            ← NOUVELLE home (assemble les sections)
  home.css            ← NOUVEAU · styles de la home, tous préfixés par .pfc-home
components/
  navbar.tsx          ← REMPLACÉ · même navigation, style DA (pilule or), barre de progression
  footer.tsx          ← REMPLACÉ · footer commun (aucune page ne doit en afficher un autre)
  home/
    sections.tsx      ← balisage des sections statiques (Hero, Ticker, Film, Story, Champions…)
    Countdown.tsx     ← carte « Next match » (client)
    CrestBreakdown.tsx← section écusson interactive (client)
    SeasonStats.tsx   ← stats SportEasy, onglets Fc Punjab / MondayAssos (client)
    SectionRail.tsx   ← points latéraux de la home (client), home uniquement
    HomeMotion.tsx    ← TOUTES les animations au scroll (GSAP + ScrollTrigger), dans l'ordre de la page
lib/
  home-data.ts        ← tout le contenu modifiable (prochain match, DFT, stats, textes, liens)
public/home/          ← médias de la home (16 fichiers, 16 Mo)
```

### Navigation

- **Navbar (toutes les pages)** : Home, Achievements, The Team, Vestiaire 3D, Our Story, Contact, et le bouton « Join the pride » qui mène à `/contact`.
  - La page courante est en pilule or. C'est calculé avec `usePathname`, l'animation `layoutId` de framer-motion est conservée.
  - Une barre de progression du scroll au dégradé signature est collée sous la navbar.
  - La liste des liens est dans `NAV_LINKS` (`lib/home-data.ts`), partagée avec le footer.
- **Rail latéral (home uniquement)** : un point par section de la home (`HOME_SECTIONS`). Il ne remplace pas la navbar et n'apparaît sur aucune autre page.
- **Liens des sections vers les pages** :

  | Lien | Page |
  |---|---|
  | Meet the squad, See the squad | `/team` |
  | Enter the 3D locker room, Customise your shirt | `/maillots` |
  | Read our story | `/story` |
  | All 14 trophies, un trophée | `/achievements` |
  | Contact the club, Register a team, Join the pride | `/contact` |

### Ordre de la home (= ordre du scroll)

| # | Section | id | Effet |
|---|---|---|---|
| 1 | Hero « ਪੰਜਾਬ / To Paris » | `top` | Parallax de la photo d'équipe, lignes qui s'écartent, halo qui suit la souris, carte prochain match |
| 2 | Bandeau défilant | — | Vitesse et inclinaison selon la vitesse du scroll |
| 3 | Chiffres 2025/26 | — | Compteurs |
| 4 | Film #TogetherWeRoar | `film` | **Épinglé**, vidéo scrubbée au scroll, mots qui glissent derrière |
| 5 | Our story | `story` | **Épinglé**, timeline qui défile à l'horizontale |
| 6 | The crest breakdown | `crest` | **Épinglé**, 6 étapes avec zoom sur l'écusson, clic possible |
| 7 | Champions | `champions` | **Épinglé**, le mot sort de derrière les trophées |
| 8 | Trophy cabinet | `trophies` | Montée des trophées, parallax, inclinaison 3D au survol |
| 9 | Champions on the road | `road` | Collage photo en parallax, révélation des photos |
| 10 | Locker room | `locker` | **Épinglé**, vidéo du vestiaire 3D scrubbée, 3 légendes |
| 11 | Matchday never stops | `stats` | Onglets d'équipe, anneau, barres, pastilles de forme |
| 12 | DFT | `dft` | Les mots « DFT » et l'année se croisent |
| 13 | Player, partner or supporter? | `join` | Le bandeau grandit |

**Règle critique (ScrollTrigger)** : les sections épinglées allongent la page. Toutes les animations doivent donc être créées **dans l'ordre de la page**. `HomeMotion.tsx` suit cet ordre et doit rester **le dernier enfant** de `<main className="pfc-home">`. Pour ajouter une section : l'insérer au même rang dans `page.tsx`, dans `HOME_SECTIONS` et dans `HomeMotion.tsx`. Le non-respect de cet ordre crée des vides au scroll.

---

## 3 · Médias à placer dans `public/home/`

| Fichier | Contenu | Source |
|---|---|---|
| `team-hero.jpg` | Photo d'équipe sur le terrain avec la coupe (fond du hero) | Envoyée par le club |
| `film.mp4`, `film-poster.jpg` | Reel « Together We Roar » (540×960, encodé image par image pour le scrubbing, sans son) | Drive · Reels finales |
| `locker.mp4`, `vestiaire.jpg` | Travelling le long du vestiaire 3D (1600×900, image par image) | Capture HD du Vestiaire 3D |
| `cup-`, `flag-`, `player-`, `squad-posc-2025.jpg` | P.O.S.C. Amsterdam 2025 | Drive · Tournoi Amsterdam mai 2025 |
| `celebration.mp4` | Célébration sur scène (boucle muette) | Drive · Tournoi Rotterdam juillet 2026 |
| `hd-mela.png`, `hd-posc.png`, `hd-coubron.png` | Trophées détourés HD (section Champions) | Page Achievements |
| `brush-tl.png`, `brush-bl.png` | Coups de pinceau orange | Planches DA du club |
| `crest.png` | Écusson | Logo du club |

Fichiers déjà présents dans le projet et utilisés tels quels :
- `public/images/logopfc.png` : navbar et footer ;
- `public/images/trophies/*.png` : vitrine de trophées, avec les noms de la page Achievements.

Pour remplacer une vidéo scrubbée, l'encoder avec une image clé par image, sinon le scrubbing saccade :
`ffmpeg -i source.mp4 -an -vf "fps=24,scale=-2:960" -c:v libx264 -crf 25 -g 1 -movflags +faststart film.mp4`

---

## 4 · Étapes d'intégration

1. **Dépendances** : `npm i gsap @gsap/react`. framer-motion et lucide-react sont déjà installés.
2. **Copier les fichiers** du zip à la racine du projet, en écrasant `app/layout.tsx`, `app/page.tsx`, `components/navbar.tsx` et `components/footer.tsx`.
   - L'ancienne home et sa fonction `FooterSection` disparaissent avec le nouveau `app/page.tsx`.
   - Ne garder aucun autre footer sur les pages.
3. **`app/globals.css`** :
   - dans `:root`, remplacer `--gold: #f2a321;` par `--gold: #f9ba32;` et `--blue: #1238ff;` par `--blue: #0000a7;` ;
   - remplacer la règle `body { … }` par :
     ```css
     body {
       margin: 0;
       min-height: 100vh;
       background:
         radial-gradient(circle at 15% 10%, rgba(242,124,39,0.10), transparent 30%),
         radial-gradient(circle at 85% 20%, rgba(0,0,167,0.22), transparent 30%),
         #050505;
       color: var(--text);
     }
     ```
   - garder le reste (`container-shell`, `panel`…). Les tokens de la DA sont dans `app/brand.css`, importé par le layout.
4. **Ancien or** : dans `app/` et `components/`, remplacer toutes les occurrences de `#f2a321` par `#f9ba32`, majuscules et minuscules, y compris `rgba(242,163,33,…)` → `rgba(249,186,50,…)`. Fichiers concernés : story, achievements, contact, section-heading, TeamExperience, GoalLeadersBanner…
5. **Adresse mail** : remplacer `contact@fcpunjab.club` par **`engagez@punjabfc.fr`** partout, notamment dans `app/contact/page.tsx`. Dans le footer, elle vient de `CLUB_EMAIL`.
6. **Hauteur de la navbar** : elle passe de 110/82 px à **82/72 px**. Dans `app/maillots/page.tsx`, remplacer `h-[calc(100dvh-110px)]` par `h-[calc(100dvh-82px)]`. Chercher d'autres `110px` liés à la navbar.
7. **Contenu** à tenir à jour dans `lib/home-data.ts` :
   - `NEXT_MATCH` : adversaire et coup d'envoi au format ISO, par exemple `"2027-01-10T10:00:00+01:00"`. Avec `null`, la carte affiche « Date to be announced », sans compte à rebours ;
   - `DFT_NEXT` : date et lieu du DFT 2027 ;
   - `TEAMS` : à brancher plus tard sur les exports du robot SportEasy.
8. `npm run dev`, puis vérifier la liste ci-dessous. Ensuite `npm run build`.

### Vérifications

- [ ] La navbar et le footer apparaissent identiques sur `/`, `/achievements`, `/team`, `/team/[slug]`, `/maillots`, `/story` et `/contact`. La pilule or suit la page courante.
- [ ] La barre de progression orange → or → bleu avance sous la navbar en scrollant.
- [ ] Home : le hero affiche « ਪੰਜਾਬ » en or (Baloo Paaji 2), « To » en blanc et « Paris » en bleu, avec la photo d'équipe en parallax.
- [ ] Film, Story, Crest, Champions et Locker restent épinglés le temps de leur animation. **Aucun vide** entre deux sections.
- [ ] Les vidéos du film et du vestiaire avancent et reculent avec le scroll. Sur iPhone, toucher l'écran une fois les débloque.
- [ ] Section écusson : les 6 étapes s'allument au scroll et au clic.
- [ ] Stats : le changement d'onglet relance l'anneau, les barres et les compteurs.
- [ ] Les points du rail latéral suivent les sections et mènent à la bonne section au clic. Le rail est masqué sous 700 px.
- [ ] En mode « réduire les animations », tout reste lisible et les vidéos ont des contrôles.
- [ ] Mobile 390 px : aucun débordement horizontal, le menu burger fonctionne, le footer passe sur 2 colonnes.
- [ ] `npm run build` passe sans erreur TypeScript.

---

## 5 · Code complet

### `app/layout.tsx`

```tsx
import "./globals.css"
import "./brand.css"
import type { Metadata } from "next"
import { Anton, Baloo_Paaji_2, Bebas_Neue, Montserrat, Yellowtail } from "next/font/google"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

// Brand typefaces (see HOME.md, "Direction artistique")
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" })
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" })
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" })
const script = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" })
const baloo = Baloo_Paaji_2({ weight: "800", subsets: ["gurmukhi", "latin"], variable: "--font-baloo", display: "swap" })

export const metadata: Metadata = {
  title: "Punjab F.C. · From Punjab to Paris",
  description: "Punjab Football Club, Paris. Founded in 2015, two teams, 14 trophies. #TogetherWeRoar",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${montserrat.variable} ${bebas.variable} ${script.variable} ${baloo.variable}`}
    >
      <body className="bg-[#050505] text-white antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
```

### `app/brand.css`

```css
/* ==========================================================================
   Punjab F.C. — brand layer, loaded on every page (import in app/layout.tsx)
   Source: club brand sheets "Logo breakdown", "Color scheme", "Logo color variations"
   ========================================================================== */

:root {
  /* Official palette */
  --orange: #f27c27;      /* Punjab Orange · passion, courage, unity */
  --gold: #f9ba32;        /* Punjab Gold · heritage, pride, radiance */
  --blue: #0000a7;        /* Royal Blue · strength, discipline, resilience */
  --white: #fffefe;       /* Pure White · unity, clarity, togetherness */

  /* Working tones */
  --blue2: #3a4bff;       /* Royal Blue made readable on black (text, small marks) */
  --bg: #050505;          /* page ground */
  --ink: #fffefe;         /* main text */
  --mute: #a9a6a0;        /* secondary text */
  --card: #0c0c0c;        /* tiles */
  --line: rgba(249, 186, 50, 0.2);

  /* Signature line: orange → gold → royal blue (under labels, top of footer, scroll bar) */
  --brand: linear-gradient(90deg, #f27c27, #f9ba32 50%, #0000a7);
}

html { scroll-padding-top: 120px; }
body { font-family: var(--font-montserrat), system-ui, sans-serif; }

/* --- Reusable brand pieces (any page) ----------------------------------- */

/* Small tracked label followed by the signature line: <p class="pfc-eyebrow">Punjab FC</p> */
.pfc-eyebrow {
  margin: 0; display: flex; align-items: center; gap: 16px;
  font-size: 12px; font-weight: 700; letter-spacing: .42em; text-transform: uppercase; color: var(--ink);
}
.pfc-eyebrow::after { content: ""; flex: 0 0 70px; height: 3px; border-radius: 2px; background: var(--brand); }

/* Section title: white line + gold line, orange→gold bar on the left
   <h2 class="pfc-title">The crest<br><span>breakdown</span></h2> */
.pfc-title {
  position: relative; margin: 0; padding-left: 26px;
  font-family: var(--font-anton), Impact, sans-serif; font-weight: 400; text-transform: uppercase; line-height: .9;
}
.pfc-title::before {
  content: ""; position: absolute; left: 0; top: .06em; bottom: .06em; width: 5px; border-radius: 3px;
  background: linear-gradient(180deg, var(--orange), var(--gold));
}
.pfc-title span { color: var(--gold); }

/* #TogetherWeRoar signature: <p class="pfc-script">#TogetherWe<b>Roar</b></p> */
.pfc-script { font-family: var(--font-script), cursive; font-weight: 400; letter-spacing: 0; text-transform: none; }
.pfc-script b { font-weight: 400; color: var(--gold); }

/* --- Footer (components/footer.tsx) --------------------------------------- */
.pfc-foot { position: relative; margin-top: 90px; background: #030303; overflow: hidden; color: var(--ink); }
.pfc-foot::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 3px; background: var(--brand); }
.pfc-foot .wrap { position: relative; z-index: 2; max-width: 1340px; margin: 0 auto; padding: 0 clamp(18px, 4vw, 56px); }
.pfc-foot .brush { position: absolute; right: 0; bottom: 0; width: min(420px, 40vw); transform: scaleX(-1); opacity: .7; pointer-events: none; }
.pfc-foot .fgrid { display: grid; grid-template-columns: minmax(0, 1.6fr) repeat(3, minmax(0, 1fr)); gap: 36px; padding-block: 64px 48px; }
.pfc-foot .fbrand { display: flex; align-items: center; gap: 14px; color: var(--ink); }
.pfc-foot .fbrand img { width: 56px; height: 56px; object-fit: contain; }
.pfc-foot .fbrand span { font-family: var(--font-anton), Impact, sans-serif; font-size: 24px; letter-spacing: .08em; }
.pfc-foot h3 { margin: 18px 0 0; font-family: var(--font-anton), Impact, sans-serif; font-weight: 400; font-size: 34px; line-height: 1; text-transform: uppercase; }
.pfc-foot h3 em { font-style: normal; color: var(--gold); }
.pfc-foot .lead { margin: 14px 0 0; max-width: 420px; font-size: 14px; line-height: 1.8; color: rgba(255, 254, 254, .58); }
.pfc-foot .h { margin: 0; font-size: 11px; font-weight: 700; letter-spacing: .3em; text-transform: uppercase; color: rgba(255, 254, 254, .4); }
.pfc-foot ul { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 12px; font-size: 14px; }
.pfc-foot li, .pfc-foot ul a { color: rgba(255, 254, 254, .7); transition: color .2s; }
.pfc-foot ul a:hover { color: var(--gold); }
.pfc-foot .fscript { position: absolute; right: clamp(18px, 4vw, 56px); bottom: 84px; z-index: 2; margin: 0; font-size: clamp(30px, 3.4vw, 46px); color: rgba(255, 254, 254, .9); }
.pfc-foot .fbot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; padding-block: 22px 34px; border-top: 1px solid rgba(255, 255, 255, .08); font-size: 12px; color: rgba(255, 254, 254, .45); }
.pfc-foot .partners { display: flex; flex-wrap: wrap; gap: 8px 22px; align-items: center; }
.pfc-foot .partners b { font-weight: 700; letter-spacing: .24em; text-transform: uppercase; font-size: 11px; color: rgba(255, 254, 254, .35); }
.pfc-foot .partners span { color: rgba(255, 254, 254, .75); font-weight: 600; }
@media (max-width: 900px) {
  .pfc-foot .fgrid { grid-template-columns: 1fr 1fr; }
  .pfc-foot .fgrid > div:first-child { grid-column: 1 / -1; }
  .pfc-foot .fscript { position: static; text-align: center; margin: 0 0 20px; }
}
```

### `app/page.tsx`

```tsx
import "./home.css"
import type { Metadata } from "next"
import { Champions, Dft, Film, Hero, JoinCta, Locker, OnTheRoad, SeasonNumbers, Story, Ticker, TrophyShelf } from "@/components/home/sections"
import CrestBreakdown from "@/components/home/CrestBreakdown"
import SeasonStats from "@/components/home/SeasonStats"
import SectionRail from "@/components/home/SectionRail"
import HomeMotion from "@/components/home/HomeMotion"

export const metadata: Metadata = {
  title: "Punjab F.C. · From Punjab to Paris",
  description: "Punjab Football Club, Paris. Founded in 2015, two teams, 14 trophies, hosts of the Desi Football Tournament. #TogetherWeRoar",
}

// Navbar and Footer come from app/layout.tsx (shared by every page).
// Section order = scroll order: keep HomeMotion last and keep the order in lib/home-data.ts (HOME_SECTIONS).
export default function HomePage() {
  return (
    <main className="pfc-home">
      <SectionRail />
      <Hero />
      <Ticker />
      <SeasonNumbers />
      <Film />
      <Story />
      <CrestBreakdown />
      <Champions />
      <TrophyShelf />
      <OnTheRoad />
      <Locker />
      <SeasonStats />
      <Dft />
      <JoinCta />
      <HomeMotion />
    </main>
  )
}
```

### `components/navbar.tsx`

```tsx
"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { NAV_LINKS } from "@/lib/home-data"

// Site-wide navbar: one pill per page, the current page in Punjab Gold.
// Home sections are NOT in here: the home page has its own side rail (components/home/SectionRail.tsx).
export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-[#f9ba32]/15 bg-[#050505]/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md"
            : "border-[#f9ba32]/10 bg-[#050505]/60 backdrop-blur-sm"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-6 transition-all duration-300 md:px-10 ${
            scrolled ? "h-[72px]" : "h-[82px]"
          }`}
        >
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logopfc.png" alt="Punjab F.C. crest" width={52} height={52} className="h-12 w-12 object-contain" priority />
            <span className="font-[family-name:var(--font-anton)] text-[22px] uppercase tracking-[0.08em] text-white">Punjab F.C.</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.06] p-1.5 xl:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors ${
                    active ? "text-black" : "text-white/70 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[#f9ba32]"
                      transition={{ type: "spring", stiffness: 360, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <Link
            href="/contact"
            className="hidden rounded-full border border-[#f9ba32]/70 px-5 py-2.5 text-[14px] font-semibold text-[#f9ba32] transition hover:bg-[#f9ba32] hover:text-black xl:inline-flex"
          >
            Join the pride
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Page scroll progress in the signature gradient (orange → gold → royal blue) */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress, background: "var(--brand)" }}
          className="absolute bottom-[-1px] left-0 h-[3px] w-full origin-left"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-0 top-[72px] z-40 border-b border-white/10 bg-[#050505]/96 px-6 py-5 backdrop-blur-xl xl:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-5 py-4 text-[15px] font-semibold ${
                    isActive(item.href) ? "bg-[#f9ba32] text-black" : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

### `components/footer.tsx`

```tsx
import Link from "next/link"
import { CLUB_EMAIL, INSTAGRAM, NAV_LINKS, PARTNERS } from "@/lib/home-data"

// Site-wide footer (rendered once in app/layout.tsx). Styles: app/brand.css, section "Footer".
export default function Footer() {
  const pages = NAV_LINKS.filter((l) => ["/", "/achievements", "/team", "/maillots"].includes(l.href))
  return (
    <footer className="pfc-foot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="brush" src="/home/brush-bl.png" alt="" aria-hidden />
      <div className="wrap fgrid">
        <div>
          <Link className="fbrand" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logopfc.png" alt="Punjab F.C. crest" />
            <span>PUNJAB F.C.</span>
          </Link>
          <h3>
            From Punjab <em>to Paris.</em>
          </h3>
          <p className="lead">
            Founded in 2015, Punjab F.C. brings the Punjabi community of Paris together around one shirt: two teams, the
            FSGT season and the biggest Desi tournaments in Europe.
          </p>
        </div>

        <div>
          <p className="h">Navigation</p>
          <ul>
            {pages.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="h">Club</p>
          <ul>
            <li><Link href="/story">Our Story</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><a href={INSTAGRAM.url} target="_blank" rel="noreferrer">Instagram · {INSTAGRAM.handle}</a></li>
          </ul>
        </div>

        <div>
          <p className="h">Headquarters</p>
          <ul>
            <li>Paris, France</li>
            <li><a href={`mailto:${CLUB_EMAIL}`}>{CLUB_EMAIL}</a></li>
            <li>Our roots · Our city · Our team</li>
          </ul>
        </div>
      </div>

      <p className="pfc-script fscript">
        #TogetherWe<b>Roar</b>
      </p>

      <div className="wrap fbot">
        <span>© {new Date().getFullYear()} Punjab F.C. · Paris</span>
        <div className="partners">
          <b>Partners</b>
          {PARTNERS.map((p) => (
            <span key={p}>{p}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
```

### `lib/home-data.ts`

```ts
// Content of the home page. Edit here, not in the components.
// Sources: SportEasy (stats as of 12 December 2026), @punjabfc.paris, club brand sheets, club Drive.

/** Next fixture. Leave kickoff as null until the date is known: the card then shows "to be announced". */
export const NEXT_MATCH: { team: string; opponent: string | null; kickoff: string | null } = {
  team: "Fc Punjab",
  opponent: null, // e.g. "SS FC"
  kickoff: null, // ISO date with time zone, e.g. "2027-01-10T10:00:00+01:00"
}

/** Desi Football Tournament, next edition. null = "to be announced". */
export const DFT_NEXT: { year: number; date: string | null; venue: string | null } = {
  year: 2027,
  date: null,
  venue: null,
}

/** Home page sections, in page order: used by the side rail (home only, never the main nav). */
export const HOME_SECTIONS = [
  { id: "top", label: "Top" },
  { id: "film", label: "Film" },
  { id: "story", label: "Story" },
  { id: "crest", label: "The crest" },
  { id: "champions", label: "Champions" },
  { id: "trophies", label: "Trophies" },
  { id: "road", label: "On the road" },
  { id: "locker", label: "Locker room" },
  { id: "stats", label: "Season" },
  { id: "dft", label: "DFT" },
] as const

export const TICKER = [
  "Together we roar",
  "14 trophies",
  "Punjab to Paris",
  "315 goals in 2025/26",
  "Den Haag champions 2026",
  "Our roots. Our city. Our team.",
]

/** Official 2025/26 review (Instagram). */
export const SEASON_2526 = [
  { value: 38, unit: "", label: "Matches" },
  { value: 315, unit: "", label: "Goals" },
  { value: 153, unit: "", label: "Assists" },
  { value: 61, unit: "%", label: "Wins" },
]

export const STORY = [
  { year: "2015", title: "The first whistle", text: "Punjab Football Club is founded in Paris, in yellow and black." },
  { year: "2022", title: "First silverware", text: "Winners of the Martyrs Memorial tournament, presented by Punjab Sports Club France." },
  { year: "2023", title: "The breakthrough year", text: "Winners in Den Haag and Malakoff, first at Sher-e-Punjab, third at P.O.S.C. Amsterdam." },
  { year: "2025", title: "Champions abroad", text: "P.O.S.C. Amsterdam winners, Coubron champions, top of the Antwerp Sikh League." },
  { year: "25/26", title: "A record season", text: "38 matches, 315 goals, 153 assists and 61% wins." },
  { year: "2026", title: "Hosts and champions", text: "9th Mela Den Haag winners and hosts of the 4th Desi Football Tournament in Bobigny." },
]

/** Crest breakdown, from the club's "Logo breakdown" sheet. x / y = hotspot position on the crest, in %. */
export const CREST = [
  { title: "The lion", text: "A symbol of pride and strength, honouring our Punjabi heritage.", x: 34, y: 41 },
  { title: "The stars", text: "Guiding us towards our dreams and ambitions.", x: 81, y: 33 },
  { title: "The ball", text: "A symbol of movement and the passion that unites us.", x: 69, y: 47 },
  { title: "The Eiffel Tower", text: "A central symbol of our Parisian roots and identity.", x: 51, y: 27 },
  { title: "Punjab", text: "“Punjab” written in Gurmukhi inside the Eiffel Tower: our culture, our identity and our sense of belonging.", x: 51, y: 55 },
  {
    title: "Our iconic colours",
    text: "A tribute to our roots, traditions and energy.",
    x: 5,
    y: 52,
    swatches: [
      { name: "Punjab orange", hex: "#f27c27" },
      { name: "Punjab gold", hex: "#f9ba32" },
      { name: "Royal blue", hex: "#0000a7" },
      { name: "Pure white", hex: "#fffefe" },
    ],
  },
]

/** Trophy shelf (images already in public/images/trophies from the Achievements page). */
export const TROPHIES = [
  { file: "mela-den-haag-2026", name: "9th Mela Den Haag", result: "Winners · 2026" },
  { file: "posc-amsterdam-2025", name: "P.O.S.C. Amsterdam", result: "Winners · 2025" },
  { file: "tournoi-coubron-2025", name: "Tournoi de Coubron", result: "Champions · 2025" },
  { file: "antwerp-sikh-league-2025", name: "Antwerp Sikh League", result: "1st place · 2024/25" },
  { file: "den-haag-5th-tournament", name: "5th Den Haag Tournament", result: "Winners · 2023" },
  { file: "indo-french-malakoff-2023", name: "Indo French Malakoff", result: "Winners · 2023" },
  { file: "sher-e-punjab", name: "Sher-e-Punjab Cup", result: "1st place · 2023" },
  { file: "martyrs-memorial-2022", name: "Martyrs Memorial", result: "Winners · 2022" },
]

/** "Champions on the road" collage. depth = parallax drift in px. Captions come from the Drive folder names. */
export const ROAD = [
  { cls: "p1", depth: -40, src: "/home/cup-posc-2025.jpg", alt: "The captain receives the P.O.S.C. Amsterdam cup, 2025", caption: "Amsterdam · June 2025" },
  { cls: "p2", depth: 60, src: "/home/flag-posc-2025.jpg", alt: "Players under the Punjab F.C. flag", caption: "Flag up" },
  { cls: "p3", depth: 30, src: "/home/player-posc-2025.jpg", alt: "A Punjab F.C. player with the P.O.S.C. trophy and medal", caption: "1st prize · 15-6-2025" },
  { cls: "p4", depth: -20, video: "/home/celebration.mp4", alt: "Players celebrating on stage", caption: "Rotterdam · July 2026" },
  { cls: "p5", depth: 80, src: "/home/squad-posc-2025.jpg", alt: "The squad arm in arm after the final", caption: "One squad" },
]

/** Season 2026/27 from SportEasy (12 December 2026). Replace with the SportEasy robot's export when it is wired. */
export type Result = "W" | "D" | "L"
export const TEAMS: {
  name: string
  played: number
  won: number
  drawn: number
  lost: number
  scored: number
  conceded: number
  formTitle: string
  form: Result[]
  formNote: string
  scorers: [string, number][]
}[] = [
  {
    name: "Fc Punjab",
    played: 16, won: 11, drawn: 2, lost: 3, scored: 140, conceded: 95,
    formTitle: "Latest result",
    form: ["W"],
    formNote: "Fc Punjab 14–3 SS FC · 6 December 2026. The full run of form arrives with the SportEasy match list.",
    scorers: [["Mohit Singh", 23], ["Sukha Shergill", 19], ["Gurdit Sandhu", 16], ["Guptfauj Singh", 14]],
  },
  {
    name: "MondayAssos",
    played: 10, won: 7, drawn: 0, lost: 3, scored: 70, conceded: 40,
    formTitle: "Last 10 matches",
    form: ["W", "W", "W", "L", "L", "W", "W", "W", "W", "L"],
    formNote: "Best run: 4 wins in a row, 9 to 30 November 2026.",
    scorers: [["Rayan Mohamdi", 13], ["Mickael Lis", 10], ["Mohit Singh", 9], ["Guptfauj Singh", 7]],
  },
]

export const PARTNERS = ["ARCELEC", "Airisflow.com", "IamDesiMag"]
export const CLUB_EMAIL = "engagez@punjabfc.fr"
export const INSTAGRAM = { handle: "@punjabfc.paris", url: "https://www.instagram.com/punjabfc.paris/" }

/** Main navigation, shared by the navbar and the footer. */
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Achievements", href: "/achievements" },
  { label: "The Team", href: "/team" },
  { label: "Vestiaire 3D", href: "/maillots" },
  { label: "Our Story", href: "/story" },
  { label: "Contact", href: "/contact" },
]
```

### `components/home/sections.tsx`

```tsx
import Link from "next/link"
import Countdown from "./Countdown"
import { DFT_NEXT, ROAD, SEASON_2526, STORY, TICKER, TROPHIES } from "@/lib/home-data"

// Static markup of the home sections. Every scroll animation lives in HomeMotion.tsx,
// which targets the ids and classes used here: keep them when you edit.
/* eslint-disable @next/next/no-img-element */

export function Hero() {
  return (
    <section id="top">
      <div className="layer bgimg" data-speed="0.45" role="img" aria-label="The Punjab F.C. squad on the pitch with their trophy" />
      <div className="shade" />
      <div className="glow2" />
      <div className="glow" id="glow" />
      <img className="brush" src="/home/brush-tl.png" alt="" aria-hidden style={{ left: 0, top: 0, width: "min(220px,22vw)", opacity: 0.85 }} />
      <p className="roots">Our roots<br />Our city<br />Our team</p>
      <div className="wrap hero">
        <div style={{ flex: "1 1 560px" }}>
          <p className="eyebrow pre">Est. 2015 · Paris</p>
          <h1 id="h1" aria-label="Punjab to Paris">
            <span id="l1" lang="pa">ਪੰਜਾਬ</span>
            <span id="l2"><span>To</span> <span className="bl">Paris</span></span>
          </h1>
          <p className="lede">Rooted in Punjab, representing in Paris. From our neighbourhoods to the biggest Desi tournaments in Europe.</p>
          <div className="ctas">
            <Link className="btn mag" href="/team">Meet the squad</Link>
            <Link className="btn ghost mag" href="/maillots">Enter the 3D locker room</Link>
          </div>
        </div>
        <Countdown />
      </div>
      <span className="scrollcue">Scroll</span>
    </section>
  )
}

export function Ticker() {
  const items = [...TICKER, ...TICKER, ...TICKER]
  return (
    <div className="ticker">
      <div className="track" id="tick">
        {items.map((t, i) => (
          <span key={i}>{t} <em>✦</em></span>
        ))}
      </div>
    </div>
  )
}

export function SeasonNumbers() {
  return (
    <section className="wrap" style={{ paddingBlock: "110px 40px" }}>
      <p className="eyebrow">Season 2025/26 · Official review</p>
      <div className="nums" id="nums">
        {SEASON_2526.map((n) => (
          <div key={n.label}>
            <b data-to={n.value} data-u={n.unit}>{n.value}{n.unit}</b>
            <span>{n.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Film() {
  return (
    <section id="film">
      <span className="fword" id="fl">Together</span>
      <div className="fw" id="fw">
        <video id="fvid" src="/home/film.mp4" muted playsInline preload="auto" poster="/home/film-poster.jpg" />
      </div>
      <span className="fword" id="fr">we roar</span>
      <p className="ftag">
        <span className="script" style={{ fontSize: 34, color: "var(--ink)" }}>#TogetherWe<b>Roar</b></span>
        <br />
        <span className="note">Club film · scroll to play</span>
      </p>
    </section>
  )
}

export function Story() {
  return (
    <section id="story">
      <div className="wrap storyhead">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 style={{ marginTop: 14 }}>From Punjab<br /><span style={{ color: "var(--gold)" }}>to Paris</span></h2>
        </div>
        <div>
          <p>Founded in 2015, Punjab F.C. brings the Punjabi community of Paris together around one shirt. Today: two teams, the FSGT season and the biggest Desi tournaments in Europe.</p>
          <Link href="/story" style={{ display: "inline-block", marginTop: 14, fontSize: 13, fontWeight: 600, letterSpacing: ".2em", textTransform: "uppercase" }}>Read our story →</Link>
        </div>
      </div>
      <div className="rail">
        <div className="slides" id="slides">
          {STORY.map((s) => (
            <article className="slide" key={s.year}>
              <span className="yr">{s.year}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="prog"><i id="sprog" /></div>
    </section>
  )
}

export function Champions() {
  return (
    <section id="champions" aria-label="Champions">
      <div className="beam a" id="beamA" />
      <div className="beam b" id="beamB" />
      <div className="ctop">
        <p className="eyebrow">14 trophies since 2015</p>
        <p>Den Haag 2026 · Amsterdam 2025 · Coubron 2025</p>
      </div>
      <p className="cword" id="cword">Champions</p>
      <div className="floor" id="floor" />
      <div className="cups">
        <img id="cupL" src="/home/hd-posc.png" alt="P.O.S.C. Amsterdam trophy, 2025" />
        <img id="cupM" src="/home/hd-mela.png" alt="9th Mela Den Haag trophy, 2026" />
        <img id="cupR" src="/home/hd-coubron.png" alt="Tournoi de Coubron trophy, 2025" />
      </div>
    </section>
  )
}

export function TrophyShelf() {
  return (
    <section id="trophies">
      <div className="wrap">
        <div className="thead">
          <h2>The trophy<br /><span style={{ color: "var(--gold)" }}>cabinet</span></h2>
          <Link href="/achievements" style={{ fontSize: 13, fontWeight: 600, letterSpacing: ".2em", textTransform: "uppercase" }}>All 14 trophies →</Link>
        </div>
        <div className="shelf" id="shelf">
          {TROPHIES.map((t) => (
            <Link href="/achievements" className="tro" key={t.file}>
              <div className="tw"><img src={`/images/trophies/${t.file}.png`} alt={`${t.name} trophy`} loading="lazy" /></div>
              <hr />
              <small>{t.result}</small>
              <span>{t.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function OnTheRoad() {
  return (
    <section id="road">
      <div className="wrap">
        <div className="rhead">
          <div>
            <p className="eyebrow">P.O.S.C. Amsterdam · winners 2025</p>
            <h2 style={{ marginTop: 14 }}>Champions<br /><span style={{ color: "var(--gold)" }}>on the road</span></h2>
          </div>
          <p>Amsterdam, Den Haag, Antwerp, Rotterdam: every summer the squad packs the yellow and black and brings silverware back to Paris.</p>
        </div>
        <div className="collage">
          {ROAD.map((r) => (
            <figure className={`ph ${r.cls}`} data-d={r.depth} key={r.cls}>
              {r.video ? (
                <video src={r.video} muted playsInline loop autoPlay preload="metadata" aria-label={r.alt} />
              ) : (
                <img src={r.src} alt={r.alt} loading="lazy" />
              )}
              <figcaption>{r.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Locker() {
  return (
    <section id="locker">
      <video id="vid" src="/home/locker.mp4" muted playsInline preload="auto" poster="/home/vestiaire.jpg" />
      <div className="dim" />
      <div className="caps">
        <div className="cap" style={{ opacity: 1 }}>
          <p className="eyebrow">The 3D locker room</p>
          <h2 style={{ marginTop: 14 }}>Every<br /><span style={{ color: "var(--gold)" }}>shirt</span></h2>
        </div>
        <div className="cap">
          <h2>Every<br /><span style={{ color: "var(--gold)" }}>number</span></h2>
          <p>Goalkeepers, defenders, midfielders, forwards: one shirt per player on the rail.</p>
        </div>
        <div className="cap">
          <h2>Your name.<br /><span style={{ color: "var(--gold)" }}>Our colours.</span></h2>
          <p>Walk through in 3D, then put your own name and number on the 2026/27 kit.</p>
          <Link className="btn mag" href="/maillots" style={{ marginTop: 26 }}>Customise your shirt</Link>
        </div>
      </div>
      <p className="note lnote">Sequence filmed in the 3D locker room</p>
    </section>
  )
}

export function Dft() {
  const when = [DFT_NEXT.date, DFT_NEXT.venue].filter(Boolean).join(" · ") || "Date and venue to be announced"
  return (
    <section id="dft">
      <img className="ghost" id="ghost" src="/home/crest.png" alt="" aria-hidden />
      <img className="brush" src="/home/brush-tl.png" alt="" aria-hidden style={{ right: 0, top: 0, width: "min(300px,30vw)", transform: "scaleX(-1)" }} />
      <img className="brush" src="/home/brush-bl.png" alt="" aria-hidden style={{ left: 0, bottom: 0, width: "min(460px,45vw)" }} />
      <p style={{ position: "relative", margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: ".3em", textTransform: "uppercase", color: "var(--ink)" }}>
        Desi Football Tournament · hosted by Punjab F.C.
      </p>
      <p className="dftt"><span id="d1">DFT</span><span id="d2" className="outline">{DFT_NEXT.year}</span></p>
      <p style={{ position: "relative", margin: "24px auto 0", maxWidth: 620, fontSize: 18, color: "#cfc9bd" }}>
        Four editions in. One community. {when}. Register your team.
      </p>
      <Link className="b2 mag" href="/contact">Register a team</Link>
    </section>
  )
}

export function JoinCta() {
  return (
    <section id="join">
      <h2>Player, partner or supporter?</h2>
      <Link className="btn mag" href="/contact" style={{ background: "#0b0b0b", color: "var(--ink)" }}>Contact the club</Link>
    </section>
  )
}
```

### `components/home/Countdown.tsx`

```tsx
"use client"

import { useEffect, useState } from "react"
import { NEXT_MATCH } from "@/lib/home-data"

// "Next match" card of the hero. With no kickoff in lib/home-data.ts it says "to be announced" (no fake date).
export default function Countdown() {
  const kickoff = NEXT_MATCH.kickoff ? new Date(NEXT_MATCH.kickoff) : null
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const ms = kickoff && now !== null ? Math.max(0, kickoff.getTime() - now) : 0
  const pad = (n: number) => String(n).padStart(2, "0")
  const parts: [number, string][] = [
    [Math.floor(ms / 864e5), "Days"],
    [Math.floor(ms / 36e5) % 24, "Hours"],
    [Math.floor(ms / 6e4) % 60, "Min"],
    [Math.floor(ms / 1e3) % 60, "Sec"],
  ]

  return (
    <div className="match" id="match">
      <p className="eyebrow" style={{ fontSize: 11 }}>Next match · {NEXT_MATCH.team}</p>
      <p className="vs">
        Punjab F.C. <span style={{ color: "#7d776c" }}>vs</span> {NEXT_MATCH.opponent ?? "TBA"}
      </p>
      {kickoff ? (
        <>
          <p style={{ margin: 0, fontSize: 14, color: "var(--mute)" }}>
            {kickoff.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} ·{" "}
            {kickoff.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
          </p>
          <div className="cd" aria-live="off">
            {parts.map(([v, l]) => (
              <div key={l}>
                <b>{now === null ? "--" : pad(v)}</b>
                <small>{l}</small>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p style={{ margin: 0, fontSize: 14, color: "var(--mute)" }}>Date to be announced · follow the club on Instagram</p>
      )}
      <p className="note" style={{ margin: "14px 0 0", fontSize: 12 }}>From the SportEasy calendar</p>
    </div>
  )
}
```

### `components/home/CrestBreakdown.tsx`

```tsx
"use client"

import { useEffect, useState } from "react"
import { CREST } from "@/lib/home-data"

// "The crest breakdown". The active part changes on click, and on scroll through the
// "pfc:crest" event sent by HomeMotion (pinned section, one step per part).
export default function CrestBreakdown() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onStep = (e: Event) => setActive((e as CustomEvent<number>).detail)
    window.addEventListener("pfc:crest", onStep)
    return () => window.removeEventListener("pfc:crest", onStep)
  }, [])

  const c = CREST[active]
  const zoom = c.swatches ? 1 : 1.4

  return (
    <section id="crest">
      <div className="wrap cgrid">
        <div className="cview">
          <div className="cimg" id="cimg" style={{ transformOrigin: `${c.x}% ${c.y}%`, transform: `scale(${zoom})` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/crest.png" alt="The Punjab F.C. crest" />
            {CREST.map((p, i) => (
              <button
                key={p.title}
                type="button"
                className={`hs${i === active ? " on" : ""}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                aria-label={p.title}
                onClick={() => setActive(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">Punjab FC</p>
          <h2 style={{ marginTop: 14, fontSize: "clamp(52px,6.5vw,96px)" }}>
            The crest
            <br />
            <span style={{ color: "var(--gold)" }}>breakdown</span>
          </h2>
          <ol className="clist">
            {CREST.map((p, i) => (
              <li key={p.title}>
                <button type="button" className={i === active ? "on" : ""} onClick={() => setActive(i)} aria-pressed={i === active}>
                  <span className="n">0{i + 1}</span>
                  <span>
                    <b>{p.title}</b>
                    <p>{p.text}</p>
                    {p.swatches && (
                      <span className="sw">
                        {p.swatches.map((s) => (
                          <i key={s.hex} style={{ ["--c" as string]: s.hex }}>{s.name}</i>
                        ))}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
```

### `components/home/SeasonStats.tsx`

```tsx
"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import gsap from "gsap"
import { TEAMS, type Result } from "@/lib/home-data"

const COLORS: Record<Result, { bg: string; fg: string }> = {
  W: { bg: "#f9ba32", fg: "#0b0b0b" }, // gold
  D: { bg: "#3a4bff", fg: "#ffffff" }, // royal blue (readable)
  L: { bg: "#f27c27", fg: "#ffffff" }, // orange
}

function ring(w: number, d: number, l: number, k: number) {
  const t = w + d + l
  const a = (w / t) * 360 * k
  const b = a + (d / t) * 360 * k
  const c = 360 * k
  return `conic-gradient(#f9ba32 0 ${a}deg,#3a4bff ${a}deg ${b}deg,#f27c27 ${b}deg ${c}deg,#1d1a15 ${c}deg 360deg)`
}

// "Matchday never stops": SportEasy stats with a Fc Punjab / MondayAssos switch.
// Animates (ring, bars, pills, counters) the first time it is seen and on every team change.
export default function SeasonStats() {
  const [team, setTeam] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const seen = useRef(false)
  const t = TEAMS[team]
  const top = t.scorers[0][1]

  const play = () => {
    const el = root.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ringEl = el.querySelector<HTMLElement>(".ring")
    const o = { k: 0 }
    gsap.to(o, { k: 1, duration: 1.3, ease: "power3.out", onUpdate: () => { if (ringEl) ringEl.style.background = ring(t.won, t.drawn, t.lost, o.k) } })
    gsap.from(el.querySelectorAll(".meter i, .sb i"), { scaleX: 0, duration: 1.1, ease: "power3.out", stagger: 0.08 })
    gsap.from(el.querySelectorAll(".pills span"), { scale: 0, duration: 0.5, ease: "back.out(2.4)", stagger: 0.06 })
    el.querySelectorAll<HTMLElement>("[data-to]").forEach((n) => {
      const to = Number(n.dataset.to)
      const v = { v: 0 }
      gsap.to(v, { v: to, duration: 1.4, ease: "power2.out", onUpdate: () => { n.textContent = String(Math.round(v.v)) } })
    })
  }

  // first reveal
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen.current) { seen.current = true; play(); io.disconnect() }
    }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // team change
  useEffect(() => {
    if (seen.current) play()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team])

  return (
    <section id="stats" className="wrap">
      <div className="shead">
        <div>
          <p className="eyebrow"><span className="live" />Season 2026/27 · from SportEasy</p>
          <h2 style={{ marginTop: 14 }}>
            Matchday
            <br />
            <span style={{ color: "var(--gold)" }}>never stops</span>
          </h2>
        </div>
        <div className="tabs" role="tablist" aria-label="Team">
          {TEAMS.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              aria-selected={k === team}
              onClick={() => setTeam(k)}
              onKeyDown={(e: KeyboardEvent<HTMLButtonElement>) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") setTeam((team + 1) % TEAMS.length) }}
            >
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className="bento" ref={root}>
        <div className="tile">
          <p>Record</p>
          <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 20 }}>
            <div className="ring" style={{ background: ring(t.won, t.drawn, t.lost, 1) }}>
              <div>
                <b data-to={t.played}>{t.played}</b>
                <small style={{ color: "#8f897d" }}>played</small>
              </div>
            </div>
            <div style={{ display: "grid", gap: 8, color: "#cfc9bd" }}>
              <span><b style={{ color: "#f9ba32" }}>{t.won}</b> wins</span>
              <span><b style={{ color: "#7d8aff" }}>{t.drawn}</b> draws</span>
              <span><b style={{ color: "#f27c27" }}>{t.lost}</b> losses</span>
            </div>
          </div>
        </div>

        <div className="tile">
          <p>Goals</p>
          <div style={{ display: "flex", gap: 30, marginTop: 16 }}>
            <div><div className="gl" style={{ color: "#f9ba32" }} data-to={t.scored}>{t.scored}</div><small style={{ color: "#cfc9bd" }}>scored</small></div>
            <div><div className="gl" data-to={t.conceded}>{t.conceded}</div><small style={{ color: "#cfc9bd" }}>conceded</small></div>
          </div>
          <div className="meter"><i style={{ transform: `scaleX(${t.scored / (t.scored + t.conceded)})` }} /></div>
        </div>

        <div className="tile">
          <p>Top scorers</p>
          <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
            {t.scorers.map(([n, g]) => (
              <div key={n}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{n}</span>
                  <b style={{ fontFamily: "var(--font-anton),Impact,sans-serif", fontWeight: 400, fontSize: 18, color: "#f9ba32" }}>{g}</b>
                </div>
                <div className="sb"><i style={{ transform: `scaleX(${g / top})` }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="tile" style={{ gridColumn: "1 / -1" }}>
          <p>{t.formTitle}</p>
          <div className="pills">
            {t.form.map((r, i) => (
              <span key={i} style={{ background: COLORS[r].bg, color: COLORS[r].fg }}>{r}</span>
            ))}
          </div>
          <p style={{ margin: "18px 0 0", color: "#cfc9bd" }}>{t.formNote}</p>
        </div>
      </div>

      <p className="note" style={{ marginTop: 16 }}>
        SportEasy figures as of 12 December 2026. <Link href="/team">See the squad →</Link>
      </p>
    </section>
  )
}
```

### `components/home/SectionRail.tsx`

```tsx
"use client"

import { useEffect, useState } from "react"
import { HOME_SECTIONS } from "@/lib/home-data"

// Home-only side rail: one dot per home section, lit while the section is in view.
// It never replaces the main navbar (which links to pages).
export default function SectionRail() {
  const [active, setActive] = useState<string>(HOME_SECTIONS[0].id)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: "-45% 0px -54% 0px" },
    )
    HOME_SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <div id="rail" role="navigation" aria-label="Sections of the home page">
      {HOME_SECTIONS.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""} aria-current={active === s.id ? "true" : undefined}>
          <span>{s.label}</span>
        </a>
      ))}
    </div>
  )
}
```

### `components/home/HomeMotion.tsx`

```tsx
"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger, useGSAP)

type Scrubber = { v: HTMLVideoElement; want: number; have: number }

// Every scroll animation of the home page, created in PAGE ORDER.
// Pinned sections add scroll length to everything below them, so a trigger must never be created
// before a pinned section that sits above it. Add new sections in the same order as on the page.
// Renders nothing; mount it once, as the LAST child of <main className="pfc-home">.
export default function HomeMotion() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLVideoElement>("#fvid, #vid").forEach((v) => (v.controls = true))
      document.querySelectorAll<HTMLElement>(".pfc-home .cap").forEach((c, i) => (c.style.opacity = i === 2 ? "1" : "0"))
      return
    }

    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s))
    const cleanups: (() => void)[] = []
    const on = <K extends keyof WindowEventMap>(el: Window | Element, ev: K | string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn, opts)
      cleanups.push(() => el.removeEventListener(ev, fn, opts))
    }
    const countUp = (els: HTMLElement[]) =>
      els.forEach((el) => {
        const to = Number(el.dataset.to), u = el.dataset.u || "", o = { v: 0 }
        gsap.to(o, { v: to, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v) + u } })
      })

    /* 1 · HERO — lines (never letters: Gurmukhi vowel signs must stay joined), then parallax layers */
    gsap.from("#l1, #l2 > span", { yPercent: 60, opacity: 0, rotate: 3, duration: 1, ease: "power4.out", stagger: 0.14, delay: 0.15 })
    gsap.from(".pfc-home .lede, .pfc-home .ctas, #match", { y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.6 })
    const heroST = { trigger: "#top", start: "top top", end: "bottom top", scrub: true }
    $$("#top [data-speed]").forEach((el) => gsap.to(el, { yPercent: 30 * Number(el.dataset.speed), ease: "none", scrollTrigger: heroST }))
    gsap.to("#glow", { scale: 1.4, opacity: 0.3, ease: "none", scrollTrigger: heroST })
    gsap.to("#l1", { xPercent: -18, ease: "none", scrollTrigger: heroST })
    gsap.to("#l2", { xPercent: 14, ease: "none", scrollTrigger: heroST })
    gsap.to("#match", { y: -80, ease: "none", scrollTrigger: heroST })
    const gx = gsap.quickTo("#glow", "x", { duration: 1.2 }), gy = gsap.quickTo("#glow", "y", { duration: 1.2 })
    const top = $("#top")
    if (top) on(top, "pointermove", (e: PointerEvent) => { gx((e.clientX / innerWidth - 0.5) * 160); gy((e.clientY / innerHeight - 0.5) * 80) })

    /* 2 · TICKER — speed and skew follow the scroll velocity and direction */
    const tr = $("#tick")
    let tx = 0, dir = 1, boost = 0
    ScrollTrigger.create({ onUpdate: (s: ScrollTrigger) => { dir = s.direction; boost = Math.min(Math.abs(s.getVelocity()) / 120, 18) } })
    const tick = () => {
      if (!tr) return
      const w = tr.scrollWidth / 3
      tx -= (1 + boost) * dir; boost *= 0.92
      if (tx < -w) tx += w
      if (tx > 0) tx -= w
      gsap.set(tr, { x: tx, skewX: -boost * 0.6 * dir })
    }
    gsap.ticker.add(tick)
    cleanups.push(() => gsap.ticker.remove(tick))

    /* 3 · 2025/26 NUMBERS */
    ScrollTrigger.create({ trigger: "#nums", start: "top 80%", once: true, onEnter: () => countUp($$("#nums b")) })
    gsap.from("#nums div", { y: 60, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "#nums", start: "top 85%" } })

    /* Scroll-scrubbed videos: a pinned section drives its video's currentTime (videos are all-keyframe encoded) */
    const scrubbers: Scrubber[] = []
    const scrub = (v: HTMLVideoElement | null) => {
      const o: Scrubber = { v: v as HTMLVideoElement, want: 0, have: 0 }
      if (v) { scrubbers.push(o); on(v, "loadedmetadata", () => ScrollTrigger.refresh()) }
      return o
    }
    const unlock = () => scrubbers.forEach((o) => o.v.play().then(() => o.v.pause()).catch(() => {}))
    on(window, "pointerdown", unlock, { once: true })
    on(window, "touchstart", unlock, { once: true, passive: true })
    const scrubTick = () =>
      scrubbers.forEach((o) => {
        const d = o.v.duration
        if (!d) return
        o.have += (o.want - o.have) * 0.18
        const t = Math.min(d - 0.05, o.have * d)
        if (Math.abs(o.v.currentTime - t) > 0.01) o.v.currentTime = t
      })
    gsap.ticker.add(scrubTick)
    cleanups.push(() => gsap.ticker.remove(scrubTick))

    /* 4 · FILM — pinned, scrubbed, the words slide in behind the video */
    const film = scrub($<HTMLVideoElement>("#fvid"))
    gsap.timeline({ scrollTrigger: { trigger: "#film", start: "top top", end: "+=2400", pin: true, scrub: true, onUpdate: (s: ScrollTrigger) => { film.want = s.progress } } })
      .fromTo("#fw", { scale: 0.62, borderRadius: 60 }, { scale: 1, borderRadius: 28, duration: 0.35, ease: "power2.out" }, 0)
      .fromTo("#fl", { xPercent: -60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .fromTo("#fr", { xPercent: 60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .to("#fl", { xPercent: -30, opacity: 0.15, duration: 0.4 }, 0.6)
      .to("#fr", { xPercent: 30, opacity: 0.15, duration: 0.4 }, 0.6)

    /* 5 · STORY — pinned, the timeline slides sideways */
    const slides = $("#slides")
    if (slides) {
      const dist = () => slides.scrollWidth - innerWidth + 60
      const stTween = gsap.to(slides, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: "#story", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } })
      gsap.to("#sprog", { scaleX: 1, ease: "none", scrollTrigger: { trigger: "#story", start: "top top", end: () => "+=" + dist(), scrub: 0.6 } })
      $$(".pfc-home .slide").forEach((s) => {
        gsap.from(s.querySelector(".yr"), { xPercent: 40, ease: "none", scrollTrigger: { trigger: s, containerAnimation: stTween, start: "left right", end: "right left", scrub: true } })
        gsap.from(s, { rotate: 4, y: 60, opacity: 0.2, ease: "none", scrollTrigger: { trigger: s, containerAnimation: stTween, start: "left 95%", end: "left 55%", scrub: true } })
      })
    }
    gsap.from(".pfc-home .storyhead > *", { y: 50, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#story", start: "top 70%" } })

    /* 6 · CREST — pinned, one step per part (CrestBreakdown listens to "pfc:crest") */
    let step = -1
    ScrollTrigger.create({
      trigger: "#crest", start: "top top", end: "+=1800", pin: true,
      onUpdate: (st: ScrollTrigger) => {
        const i = Math.min(5, Math.floor(st.progress * 6))
        if (i !== step) { step = i; window.dispatchEvent(new CustomEvent("pfc:crest", { detail: i })) }
      },
    })
    gsap.from("#cimg img", { scale: 0.7, rotate: -8, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "#crest", start: "top 70%" } })

    /* 7 · CHAMPIONS — pinned, the word rises from behind the trophies */
    gsap.timeline({ scrollTrigger: { trigger: "#champions", start: "top top", end: "+=1500", pin: true, scrub: 0.6 } })
      .fromTo("#cword", { yPercent: 70, scale: 0.86, opacity: 0 }, { yPercent: 0, scale: 1, opacity: 1, ease: "power2.out", duration: 0.6 }, 0)
      .fromTo("#cupM", { y: 120, scale: 1.18 }, { y: 0, scale: 1, ease: "power2.out", duration: 0.6 }, 0)
      .fromTo("#cupL", { xPercent: 60, y: 60, opacity: 0 }, { xPercent: 0, y: 0, opacity: 1, duration: 0.5 }, 0.15)
      .fromTo("#cupR", { xPercent: -60, y: 60, opacity: 0 }, { xPercent: 0, y: 0, opacity: 1, duration: 0.5 }, 0.15)
      .fromTo("#floor", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 }, 0.05)
      .fromTo(".pfc-home .ctop", { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.35)
      .fromTo("#beamA", { xPercent: -30 }, { xPercent: 20, duration: 1 }, 0)
      .fromTo("#beamB", { xPercent: 30 }, { xPercent: -20, duration: 1 }, 0)
      .to("#cword", { yPercent: -12, duration: 0.4 }, 0.6)
    const champs = $("#champions")
    if (champs) on(champs, "pointermove", (e: PointerEvent) => gsap.to("#cupM", { rotationY: (e.clientX / innerWidth - 0.5) * 18, duration: 0.8, overwrite: "auto" }))

    /* 8 · TROPHY SHELF — rise in, drift at different speeds, 3D tilt on hover */
    $$(".pfc-home .tro").forEach((t, i) => {
      gsap.from(t, { y: 140, opacity: 0, rotate: i % 2 ? 5 : -5, duration: 1, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 92%" } })
      gsap.to(t.querySelector("img"), { y: ((i % 3) - 1) * -50, ease: "none", scrollTrigger: { trigger: "#trophies", start: "top bottom", end: "bottom top", scrub: true } })
      const w = t.querySelector<HTMLElement>(".tw")
      on(t, "pointermove", (e: PointerEvent) => {
        const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
        if (w) w.style.transform = `rotateY(${x * 26}deg) rotateX(${-y * 18}deg) scale(1.06)`
      })
      on(t, "pointerleave", () => { if (w) w.style.transform = "" })
    })
    gsap.from(".pfc-home .thead h2", { xPercent: -20, opacity: 0, ease: "none", scrollTrigger: { trigger: "#trophies", start: "top 90%", end: "top 40%", scrub: true } })

    /* 9 · ON THE ROAD — each photo drifts at its own depth, the image moves inside its frame */
    $$(".pfc-home .ph").forEach((f) => {
      const d = Number(f.dataset.d) || 0
      const st = { trigger: f, start: "top bottom", end: "bottom top", scrub: true }
      gsap.fromTo(f, { y: d }, { y: -d, ease: "none", scrollTrigger: st })
      gsap.fromTo(f.querySelector("img,video"), { yPercent: -15 }, { yPercent: 0, ease: "none", scrollTrigger: st })
      gsap.from(f, { clipPath: "inset(30% 30% 30% 30% round 22px)", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: f, start: "top 88%" } })
    })
    gsap.from(".pfc-home .rhead > *", { y: 50, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#road", start: "top 75%" } })

    /* 10 · LOCKER ROOM — pinned, scrubbed video, three captions in turn */
    const locker = scrub($<HTMLVideoElement>("#vid"))
    const caps = $$(".pfc-home .cap")
    gsap.timeline({ scrollTrigger: { trigger: "#locker", start: "top top", end: "+=2600", pin: true, scrub: true, onUpdate: (s: ScrollTrigger) => { locker.want = s.progress } } })
      .to(caps[0], { opacity: 0, y: -40, duration: 0.1 }, 0.28)
      .fromTo(caps[1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1 }, 0.33)
      .to(caps[1], { opacity: 0, y: -40, duration: 0.1 }, 0.6)
      .fromTo(caps[2], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1 }, 0.66)
      .to({}, { duration: 0.24 })

    /* 11 · SEASON STATS — tiles rise in (the numbers themselves animate in SeasonStats.tsx) */
    gsap.from(".pfc-home .bento .tile", { y: 80, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".pfc-home .bento", start: "top 85%" } })

    /* 12 · DFT — the two words cross, the crest turns in the background */
    const dftST = { trigger: "#dft", start: "top bottom", end: "bottom top", scrub: true }
    gsap.fromTo("#d1", { xPercent: -60 }, { xPercent: 25, ease: "none", scrollTrigger: dftST })
    gsap.fromTo("#d2", { xPercent: 60 }, { xPercent: -25, ease: "none", scrollTrigger: dftST })
    gsap.fromTo("#ghost", { rotate: -30, scale: 0.8 }, { rotate: 30, scale: 1.2, ease: "none", scrollTrigger: dftST })

    /* 13 · JOIN BAND */
    gsap.from("#join", { scale: 0.9, borderRadius: 80, opacity: 0, ease: "none", scrollTrigger: { trigger: "#join", start: "top 95%", end: "top 55%", scrub: true } })

    /* Magnetic buttons */
    $$(".pfc-home .mag").forEach((b) => {
      const mx = gsap.quickTo(b, "x", { duration: 0.4 }), my = gsap.quickTo(b, "y", { duration: 0.4 })
      on(b, "pointermove", (e: PointerEvent) => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.3); my((e.clientY - r.top - r.height / 2) * 0.4) })
      on(b, "pointerleave", () => { mx(0); my(0) })
    })

    /* Recompute every trigger in page order once images and videos have their size */
    ScrollTrigger.sort()
    const refresh = () => { ScrollTrigger.sort(); ScrollTrigger.refresh() }
    if (document.readyState === "complete") requestAnimationFrame(refresh)
    else on(window, "load", refresh)

    return () => cleanups.forEach((f) => f())
  })

  return null
}
```

### `app/home.css`

```css
/* Home page only: every rule is scoped under .pfc-home */

.pfc-home *{box-sizing:border-box;min-width:0}
.pfc-home{background:var(--bg);color:var(--ink);font-size:16px;line-height:1.55;overflow-x:clip}
.pfc-home a{color:var(--gold);text-decoration:none}
.pfc-home h1,.pfc-home h2,.pfc-home .big{font-family:var(--font-anton),Impact,sans-serif;font-weight:400;text-transform:uppercase;margin:0;line-height:.9}
.pfc-home .eyebrow{margin:0;display:flex;align-items:center;gap:16px;font-size:12px;font-weight:700;letter-spacing:.42em;text-transform:uppercase;color:var(--ink)}
.pfc-home .eyebrow::after{content:"";flex:0 0 70px;height:3px;border-radius:2px;background:var(--brand)}
.pfc-home h2{position:relative;padding-left:26px}
.pfc-home h2::before{content:"";position:absolute;left:0;top:.06em;bottom:.06em;width:5px;border-radius:3px;background:linear-gradient(180deg,var(--orange),var(--gold))}
.pfc-home #join h2,.pfc-home .dftt{padding-left:0}.pfc-home #join h2::before{display:none}
.pfc-home .script{font-family:var(--font-script),cursive;font-weight:400;text-transform:none;letter-spacing:0}
.pfc-home .script b{font-weight:400;color:var(--gold)}
.pfc-home .brush{position:absolute;pointer-events:none;z-index:1}
.pfc-home .wrap{max-width:1340px;margin:0 auto;padding:0 clamp(18px,4vw,56px)}
.pfc-home .btn{display:inline-block;background:var(--gold);color:#0b0b0b;padding:17px 30px;border-radius:999px;font-weight:800;font-size:13px;letter-spacing:.16em;text-transform:uppercase;will-change:transform}
.pfc-home .btn.ghost{background:none;color:var(--ink);border:1px solid rgba(245,243,238,.35)}
.pfc-home .note{font-size:13px;color:#7d776c}
@media (prefers-reduced-motion:reduce){.pfc-home *,.pfc-home *::before,.pfc-home *::after{animation:none!important;transition:none!important}}

.pfc-home #rail{position:fixed;right:18px;top:50%;transform:translateY(-50%);z-index:40;display:flex;flex-direction:column;gap:14px}
.pfc-home #rail a{position:relative;display:block;width:12px;height:12px;border-radius:50%;border:2px solid rgba(249,186,50,.6);transition:transform .3s,background .3s}
.pfc-home #rail a.on{background:var(--gold);transform:scale(1.35)}
.pfc-home #rail a span{position:absolute;right:22px;top:50%;transform:translateY(-50%);white-space:nowrap;font-size:12px;font-weight:600;color:var(--ink);background:rgba(5,6,8,.85);padding:4px 10px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .25s}
.pfc-home #rail a:hover span,.pfc-home #rail a:focus-visible span,.pfc-home #rail a.on span{opacity:1}
.pfc-home #rail a:not(:hover):not(:focus-visible).on span{opacity:0}
@media(max-width:700px){.pfc-home #rail{display:none}}

.pfc-home #top{position:relative;min-height:calc(100svh - 82px);display:flex;align-items:flex-end;overflow:hidden;padding-bottom:70px}
.pfc-home .layer{position:absolute;inset:-12% 0 0;will-change:transform}
.pfc-home .bgimg{background:url(/home/team-hero.jpg) center 44%/cover;filter:brightness(.45) saturate(.95)}
.pfc-home .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,6,8,.2),rgba(5,6,8,.1) 45%,var(--bg) 97%)}
.pfc-home .glow{position:absolute;right:2%;top:6%;width:min(560px,70vw);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(242,124,39,.38),rgba(242,124,39,0) 65%);will-change:transform}
.pfc-home .glow2{position:absolute;right:-8%;bottom:-10%;width:min(620px,80vw);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(0,0,167,.55),rgba(0,0,167,0) 65%)}
.pfc-home .roots{position:absolute;z-index:3;right:clamp(18px,4vw,56px);top:40px;margin:0;padding-right:16px;border-right:3px solid;border-image:linear-gradient(180deg,var(--orange),var(--gold),var(--blue2)) 1;text-align:right;font-size:12px;font-weight:700;letter-spacing:.42em;line-height:2;text-transform:uppercase}
@media(max-width:900px){.pfc-home .roots{display:none}}
.pfc-home .hero{position:relative;z-index:2;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:40px;width:100%}
.pfc-home .hero h1{font-size:clamp(72px,12vw,184px);line-height:.86}
.pfc-home .hero h1 span{display:block;white-space:nowrap}
.pfc-home .hero h1 #l1{font-family:var(--font-baloo),sans-serif;font-weight:800;color:var(--gold);font-size:.78em;line-height:1.15;text-transform:none}
.pfc-home .hero h1 #l2 span{display:inline-block}
.pfc-home .hero h1 .bl{color:var(--blue2)}
.pfc-home .eyebrow.pre::after{display:none}
.pfc-home .eyebrow.pre::before{content:"";flex:0 0 70px;height:2px;background:var(--gold)}
.pfc-home .hero h1 i{display:inline-block;font-style:normal}
.pfc-home .lede{margin:24px 0 0;max-width:520px;font-size:18px;color:#cfc9bd}
.pfc-home .ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}
.pfc-home .match{flex:0 1 380px;background:rgba(12,12,14,.84);border:1px solid rgba(249,186,50,.4);border-radius:22px;padding:24px 26px;backdrop-filter:blur(8px)}
.pfc-home .match .eyebrow::after{display:none}
.pfc-home .match .vs{margin:10px 0 4px;font-family:var(--font-anton),Impact,sans-serif;font-size:32px;text-transform:uppercase}
.pfc-home .cd{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:20px;text-align:center}
.pfc-home .cd div{background:#16151a;border-radius:12px;padding:12px 0}
.pfc-home .cd b{display:block;font-family:var(--font-anton),Impact,sans-serif;font-weight:400;font-size:32px}
.pfc-home .cd small{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#8f897d}
.pfc-home .scrollcue{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:#8f897d}


.pfc-home .ticker{border-block:1px solid rgba(249,186,50,.25);background:#0b0a08;overflow:hidden;white-space:nowrap}
.pfc-home .track{display:inline-flex;gap:48px;padding:18px 0;font-family:var(--font-anton),Impact,sans-serif;font-size:24px;letter-spacing:.06em;text-transform:uppercase;will-change:transform}
.pfc-home .track em{font-style:normal;color:var(--gold)}


.pfc-home .nums{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:2px;margin-top:28px;background:rgba(249,186,50,.25);border-radius:22px;overflow:hidden}
.pfc-home .nums div{background:#0b0a09;padding:40px 34px}
.pfc-home .nums b{display:block;font-family:var(--font-anton),Impact,sans-serif;font-weight:400;font-size:clamp(64px,8vw,104px);line-height:1;color:var(--gold)}
.pfc-home .nums span{display:block;margin-top:10px;font-size:13px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#cfc9bd}


.pfc-home #film{position:relative;height:100svh;min-height:600px;overflow:hidden;background:#000;display:grid;place-items:center}
.pfc-home .fw{position:relative;z-index:2;height:min(84svh,880px);aspect-ratio:9/16;border-radius:28px;overflow:hidden;box-shadow:0 40px 120px rgba(249,186,50,.25);will-change:transform}
.pfc-home .fw video{width:100%;height:100%;object-fit:cover;display:block}
.pfc-home .fword{position:absolute;z-index:1;top:50%;font-family:var(--font-anton),Impact,sans-serif;font-size:clamp(70px,14vw,230px);line-height:.8;text-transform:uppercase;white-space:nowrap;will-change:transform}
.pfc-home #fl{right:calc(50% + 4vw);transform:translateY(-60%)}
.pfc-home #fr{left:calc(50% + 4vw);transform:translateY(-10%);color:var(--gold)}
.pfc-home .ftag{position:absolute;z-index:3;left:0;right:0;bottom:22px;text-align:center;margin:0}
@media(max-width:700px){.pfc-home .fword{font-size:18vw}.pfc-home #fl{right:auto;left:4vw;top:12%}.pfc-home #fr{left:auto;right:4vw;top:auto;bottom:10%}}


.pfc-home #story{position:relative;height:100svh;min-height:640px;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
.pfc-home .storyhead{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px}
.pfc-home .storyhead h2{font-size:clamp(52px,7vw,104px)}
.pfc-home .storyhead p{max-width:480px;margin:0;color:#cfc9bd;font-size:17px}
.pfc-home .rail{position:relative;margin-top:48px}
.pfc-home .slides{display:flex;gap:24px;padding-left:clamp(18px,4vw,56px);will-change:transform}
.pfc-home .slide{flex:0 0 min(420px,80vw);position:relative;background:var(--card);border:1px solid var(--line);border-radius:24px;padding:30px;overflow:hidden}
.pfc-home .slide .yr{font-family:var(--font-anton),Impact,sans-serif;font-size:clamp(84px,9vw,120px);line-height:.9;color:transparent;-webkit-text-stroke:1.5px var(--gold);display:block;will-change:transform}
.pfc-home .slide h3{margin:18px 0 6px;font-size:20px}
.pfc-home .slide p{margin:0;color:var(--mute)}
.pfc-home .prog{height:2px;background:rgba(249,186,50,.2);margin:40px clamp(18px,4vw,56px) 0}
.pfc-home .prog i{display:block;height:100%;background:var(--gold);transform-origin:0 50%;transform:scaleX(0)}


.pfc-home #crest{position:relative;min-height:100svh;overflow:hidden;display:flex;align-items:center;padding:90px 0;background:radial-gradient(ellipse 40% 50% at 30% 50%,rgba(242,124,39,.14),transparent 70%),radial-gradient(ellipse 40% 50% at 45% 60%,rgba(0,0,167,.22),transparent 70%)}
.pfc-home .cgrid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(30px,5vw,80px);align-items:center;width:100%}
.pfc-home .cview{position:relative;aspect-ratio:700/661;width:min(100%,calc(74svh * 700 / 661));margin:0 auto;overflow:hidden;border-radius:28px}
.pfc-home .cimg{position:absolute;inset:0;transition:transform .9s cubic-bezier(.2,.8,.2,1)}
.pfc-home .cimg img{width:100%;height:100%;display:block}
.pfc-home .ctop .eyebrow{justify-content:center}
.pfc-home .hs{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:0;padding:0;cursor:pointer;background:rgba(255,254,254,.92);color:#050505;font:700 12px var(--font-montserrat),system-ui,sans-serif;box-shadow:0 0 0 0 rgba(249,186,50,.7);animation:ping 2.2s infinite;transition:transform .3s,background .3s}
.pfc-home .hs.on{background:var(--gold);transform:scale(1.3)}
@keyframes ping{70%{box-shadow:0 0 0 14px rgba(249,186,50,0)}100%{box-shadow:0 0 0 0 rgba(249,186,50,0)}}
.pfc-home .clist{list-style:none;margin:30px 0 0;padding:0;display:grid;gap:6px}
.pfc-home .clist li button{display:grid;grid-template-columns:44px 1fr;gap:14px;width:100%;text-align:left;background:none;border:0;border-radius:16px;padding:14px 16px;color:var(--ink);cursor:pointer;font:inherit;transition:background .3s,opacity .3s;opacity:.45}
.pfc-home .clist li button.on{background:rgba(255,255,255,.05);opacity:1}
.pfc-home .clist li button:focus-visible{outline:2px solid var(--gold)}
.pfc-home .clist b{font-family:var(--font-bebas),sans-serif;font-weight:400;font-size:30px;line-height:1;color:var(--gold);letter-spacing:.02em}
.pfc-home .clist span.n{font-family:var(--font-bebas),sans-serif;font-size:30px;line-height:1;color:var(--mute)}
.pfc-home .clist p{margin:6px 0 0;font-size:15px;color:#d8d5cf}
.pfc-home .sw{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.pfc-home .sw i{display:inline-flex;align-items:center;gap:8px;font-style:normal;font-size:12px;font-weight:600;padding:5px 10px 5px 5px;border-radius:999px;background:rgba(255,255,255,.06)}
.pfc-home .sw i::before{content:"";width:18px;height:18px;border-radius:50%;background:var(--c)}
@media(max-width:860px){.pfc-home .cgrid{grid-template-columns:1fr}.pfc-home .cview{max-width:420px}}


.pfc-home #champions{position:relative;height:100svh;min-height:640px;overflow:hidden;background:radial-gradient(ellipse 60% 40% at 50% 88%,rgba(249,186,50,.32),rgba(5,6,8,0) 70%),linear-gradient(180deg,#050608,#0b0906 70%,#050608)}
.pfc-home .beam{position:absolute;width:60vw;height:38vh;filter:blur(40px);opacity:.5;will-change:transform}
.pfc-home .beam.a{left:-10vw;top:8vh;background:linear-gradient(100deg,rgba(249,186,50,0),rgba(249,186,50,.45),rgba(249,186,50,0));transform:rotate(-14deg)}
.pfc-home .beam.b{right:-12vw;top:30vh;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,235,200,.22),rgba(255,255,255,0));transform:rotate(12deg)}
.pfc-home .ctop{position:absolute;z-index:4;top:7vh;left:0;right:0;text-align:center}
.pfc-home .ctop p:last-child{margin:10px 0 0;color:#cfc9bd}
.pfc-home .cword{position:absolute;z-index:1;left:0;right:0;top:16vh;margin:0;text-align:center;font-family:var(--font-anton),Impact,sans-serif;font-size:clamp(80px,19vw,340px);line-height:.85;text-transform:uppercase;white-space:nowrap;background:linear-gradient(180deg,#fff 30%,#f9ba32 95%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-mask-image:linear-gradient(180deg,#000 45%,transparent 88%);mask-image:linear-gradient(180deg,#000 45%,transparent 88%);will-change:transform}
.pfc-home .cups{position:absolute;z-index:3;left:0;right:0;bottom:4vh;display:flex;justify-content:center;align-items:flex-end;pointer-events:none}
.pfc-home .cups img{display:block;width:auto;filter:drop-shadow(0 40px 50px rgba(0,0,0,.75));will-change:transform}
.pfc-home #cupM{height:min(70svh,760px);position:relative;z-index:2;-webkit-box-reflect:below -6px linear-gradient(transparent 82%,rgba(255,255,255,.18))}
.pfc-home #cupL,.pfc-home #cupR{height:min(44svh,480px);filter:drop-shadow(0 30px 40px rgba(0,0,0,.8)) brightness(.8)}
.pfc-home #cupL{margin-right:-2vw}.pfc-home #cupR{margin-left:-2vw}
.pfc-home .floor{position:absolute;z-index:2;left:50%;bottom:3vh;width:min(900px,90vw);height:90px;transform:translateX(-50%);border-radius:50%;border:1px solid rgba(249,186,50,.45);box-shadow:0 0 60px rgba(249,186,50,.35),inset 0 0 40px rgba(249,186,50,.25)}
@media(max-width:700px){.pfc-home #cupL,.pfc-home #cupR{display:none}.pfc-home .cword{top:22vh}}


.pfc-home #trophies{padding:120px 0 60px;background:radial-gradient(ellipse at 50% 100%,rgba(249,186,50,.16),rgba(5,6,8,0) 60%)}
.pfc-home .thead{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px}
.pfc-home .thead h2{font-size:clamp(56px,7vw,104px)}
.pfc-home .shelf{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:34px 24px;margin-top:60px;perspective:900px}
.pfc-home .tro{display:flex;flex-direction:column;align-items:center;gap:14px;color:var(--ink);text-align:center}
.pfc-home .tro .tw{transition:transform .25s ease-out;transform-style:preserve-3d}
.pfc-home .tro img{height:260px;width:100%;object-fit:contain;filter:drop-shadow(0 26px 30px rgba(0,0,0,.65))}
.pfc-home .tro hr{width:100%;height:2px;border:0;margin:0;background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.pfc-home .tro small{font-size:11px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--gold)}
.pfc-home .tro span{font-weight:600}


.pfc-home #road{padding:110px 0 80px;overflow:hidden}
.pfc-home .rhead{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px}
.pfc-home .rhead h2{font-size:clamp(56px,7vw,104px)}
.pfc-home .rhead p{max-width:440px;margin:0;color:#cfc9bd;font-size:17px}
.pfc-home .collage{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:18px;margin-top:56px;align-items:start}
.pfc-home .ph{position:relative;margin:0;border-radius:22px;overflow:hidden;background:#111;will-change:transform}
.pfc-home .ph img,.pfc-home .ph video{display:block;width:100%;height:118%;object-fit:cover;will-change:transform}
.pfc-home .ph figcaption{position:absolute;left:14px;bottom:12px;background:rgba(5,6,8,.72);padding:6px 12px;border-radius:999px;font-size:13px;font-weight:600}
.pfc-home .p1{grid-column:1 / span 7;height:520px}.pfc-home .p2{grid-column:8 / span 5;height:420px;margin-top:80px}
.pfc-home .p3{grid-column:1 / span 4;height:560px;margin-top:-60px}.pfc-home .p4{grid-column:5 / span 4;height:420px}.pfc-home .p5{grid-column:9 / span 4;height:460px;margin-top:40px}
@media(max-width:800px){.pfc-home .collage{grid-template-columns:1fr 1fr}.pfc-home .ph{grid-column:auto!important;height:300px!important;margin-top:0!important}.pfc-home .p1{grid-column:1 / -1!important}}


.pfc-home #locker{position:relative;height:100svh;min-height:560px;overflow:hidden;background:#000}
.pfc-home #locker video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pfc-home #locker .dim{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.75),rgba(0,0,0,.15) 55%),linear-gradient(0deg,rgba(0,0,0,.6),transparent 40%)}
.pfc-home .caps{position:absolute;inset:0;display:flex;align-items:center}
.pfc-home .cap{position:absolute;left:clamp(18px,6vw,90px);max-width:560px;opacity:0}
.pfc-home .cap h2{font-size:clamp(56px,8vw,120px)}
.pfc-home .cap p{margin:16px 0 0;font-size:18px;color:#e4dfd4}
.pfc-home .lnote{position:absolute;right:20px;bottom:16px;margin:0}


.pfc-home #stats{padding-block:120px 40px}
.pfc-home .shead{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px}
.pfc-home .shead h2{font-size:clamp(56px,7vw,104px)}
.pfc-home .live{display:inline-block;width:9px;height:9px;border-radius:50%;background:#ff5a4e;margin-right:10px;animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{50%{opacity:.3}}
.pfc-home .tabs{display:flex;gap:6px;background:rgba(255,255,255,.06);padding:6px;border-radius:16px}
.pfc-home .tabs button{border:0;cursor:pointer;padding:14px 24px;min-height:44px;border-radius:12px;font:600 15px var(--font-montserrat),system-ui,sans-serif;background:none;color:#c9c4b8;transition:background .3s,color .3s}
.pfc-home .tabs button[aria-selected=true]{background:var(--gold);color:#0b0b0b}
.pfc-home .tabs button:focus-visible,.pfc-home nav a:focus-visible,.pfc-home .btn:focus-visible{outline:2px solid #fff;outline-offset:3px}
.pfc-home .bento{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:18px;margin-top:40px}
.pfc-home .tile{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:28px;transition:border-color .3s,transform .3s}
.pfc-home .tile:hover{border-color:rgba(249,186,50,.55);transform:translateY(-4px)}
.pfc-home .tile>p:first-child{margin:0;font-size:11px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:#8f897d}
.pfc-home .ring{flex:none;width:132px;height:132px;border-radius:50%;display:grid;place-items:center}
.pfc-home .ring div{width:96px;height:96px;border-radius:50%;background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center}
.pfc-home .ring b{font-family:var(--font-anton),Impact,sans-serif;font-weight:400;font-size:38px;line-height:1}
.pfc-home .gl{font-family:var(--font-anton),Impact,sans-serif;font-size:76px;line-height:1}
.pfc-home .meter{margin-top:22px;height:10px;border-radius:99px;background:#26221b;overflow:hidden}
.pfc-home .meter i,.pfc-home .sb i{display:block;height:100%;border-radius:99px;background:var(--gold);transform-origin:0 50%}
.pfc-home .sb{margin-top:6px;height:6px;border-radius:99px;background:#26221b}
.pfc-home .sb i{background:linear-gradient(90deg,var(--orange),var(--gold))}
.pfc-home .pills{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.pfc-home .pills span{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-family:var(--font-anton),Impact,sans-serif;font-size:20px}


.pfc-home #dft{margin-top:90px;padding:110px 0;background:#0b0b0b;border-block:1px solid rgba(249,186,50,.25);color:var(--gold);text-align:center;overflow:hidden;position:relative}
.pfc-home #dft .ghost{position:absolute;left:50%;top:50%;width:620px;max-width:90vw;opacity:.07;transform:translate(-50%,-50%);will-change:transform}
.pfc-home .dftt{font-family:var(--font-anton),Impact,sans-serif;font-size:clamp(64px,13vw,200px);line-height:.85;text-transform:uppercase;white-space:nowrap;display:flex;justify-content:center;gap:.25em;margin:22px 0 0}
.pfc-home .dftt span{display:inline-block;will-change:transform}
.pfc-home .outline{color:transparent;-webkit-text-stroke:2px var(--gold)}
.pfc-home #dft{background:radial-gradient(ellipse 50% 60% at 100% 100%,rgba(0,0,167,.35),transparent 70%),#080808!important}
.pfc-home #dft .b2{display:inline-block;margin-top:32px;background:var(--gold);color:#0b0b0b;padding:18px 34px;font-weight:700;font-size:13px;letter-spacing:.16em;text-transform:uppercase}


.pfc-home #join{margin:90px clamp(18px,4vw,56px) 0;border-radius:28px;background:linear-gradient(120deg,#ffd068,var(--gold) 45%,var(--orange));color:#0b0b0b;padding:clamp(40px,6vw,80px);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:30px}
.pfc-home #join h2{font-size:clamp(48px,6vw,92px);max-width:760px}
```

