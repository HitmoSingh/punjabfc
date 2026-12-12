# Page « Achievements » · brief pour Claude Code

Mission :
1. Remplacer **intégralement** `app/achievements/page.tsx` par le code complet plus bas.
2. **Renommer** `public/images/trophies/red-gold-cup.png` en `public/images/trophies/dft-paris-2024.png`.
3. Vérifier que les 14 images du tableau sont dans `public/images/trophies/`, puis tester sur http://localhost:3000/achievements.

## Ce qui change
- Les 12 trophées fictifs (Elite Cup, Heritage Shield…) sont remplacés par les **14 vrais trophées** du club, du plus récent au plus ancien.
- Les titres, dates, lieux et résultats sont relevés sur les plaques gravées, et la page est en anglais.
- Le bloc « Tournament timeline » (horaires inventés) devient **« Key facts »** : résultat, date, lieu, organisateur.
- La galerie de photos ne s'affiche que s'il y a des photos (`gallery`). Sinon, le trophée apparaît en grand.
- Le titre devient « 14 trophies. One identity. ».

## Les 14 trophées (du plus récent au plus ancien)
| # | Fichier | Trophée | Résultat | Date |
|---|---|---|---|---|
| 1 | mela-den-haag-2026.png | 9th Mela, Indian Sports & Cultural Club, Den Haag | Winners (1er prix) | 12/07/2026 |
| 2 | posc-amsterdam-2026.png | P.O.S.C. Amsterdam | 3rd place | 2026 |
| 3 | diamond-club-brescia-2025.png | 10° Torneo Diamond Club Brescia, Borgonato (IT) | 1re participation | 5–6/07/2025 |
| 4 | posc-amsterdam-2025.png | P.O.S.C. Amsterdam | Winners (1er prix) | 15/06/2025 |
| 5 | tournoi-coubron-2025.png | Tournoi de Coubron (93), FSGT Foot à 7 | Champions | 2025 |
| 6 | antwerp-sikh-league-2025.png | Antwerpse Sikhse Amateurs Voetbal Liga (BE) | 1st place | 2024–25 |
| 7 | dft-paris-2024.png | Desi Football Tournament, 3e édition, Paris | à préciser | 2024 |
| 8 | den-haag-5th-tournament.png | 5th Tournament, Indian Cultural & Sports Club Den Haag | Winners (1er prix) | 13/08/2023 |
| 9 | posc-amsterdam-2023.png | P.O.S.C. Amsterdam | 3rd place | 23/07/2023 |
| 10 | indo-french-malakoff-2023.png | Indo French Football Tournament, Malakoff | Winners | 2023 |
| 11 | sher-e-punjab.png | Sher-e-Punjab Football Association | 1st place | 2023 |
| 12 | fsgt93-coupe-consolante-2023.png | Coupe Consolante Départementale FSGT 93 Foot 7 | Finalists | 2022/23 |
| 13 | martyrs-memorial-2022.png | Annual Tournament in memory of the martyrs, Punjab Sports Club France | Winners | 2022 |
| 14 | vaisakhi-mela-2019.png | 1er prix senior voetbal, Vaisakhi Mela (Pays-Bas) | Winners | 2019 |

## Validé par le club (12/12/2026)
- Les plaques se lisent « Prijs 15-6-2025 » et « 1er Prijs senior voetbal ».
- P.O.S.C. 2025, Malakoff 2023, Den Haag 5e et Vaisakhi Mela 2019 sont des victoires.
- Brescia 2025 est une 1re participation, sans qualification pour les phases finales.
- Sher-e-Punjab date de 2023, le 5e tournoi de Den Haag du 13 août 2023, et le Vaisakhi Mela 2019 a eu lieu aux Pays-Bas.
- La coupe rouge et or est celle du DFT Paris, 3e édition, 2024.

## Reste à compléter
- Le résultat du Punjab F.C. au DFT 2024 (vainqueur ? finaliste ?). Pour l'instant, la fiche affiche « 3rd edition ».
- Les phrases de description, à relire.

## Ajouter des photos de match
Dans le trophée concerné, remplir `gallery` avec des chemins d'images placées dans `public/images/trophies/`, par exemple :
`gallery: ["/images/trophies/mela-den-haag-2026-1.jpg", "/images/trophies/mela-den-haag-2026-2.jpg"]`.
Les anciennes images `trophy-XX-*.png` ne sont plus utilisées et peuvent être supprimées.

## Code complet de `app/achievements/page.tsx`

```tsx
"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

type Trophy = {
  id: number
  slug: string
  title: string
  year: string
  location: string
  category: string
  shortLabel: string
  accent: string
  result: string
  description: string
  facts: { label: string; value: string }[]
  cover: string
  gallery: string[]
}

// The 14 trophies of Punjab F.C., newest first. Source: engraved plaques (photos sent by the club).
// To add match photos for a tournament, list them in `gallery` (files in public/images/trophies/).
const trophies: Trophy[] = [
  {
    id: 1,
    slug: "mela-den-haag-2026",
    title: "9th Mela Den Haag",
    year: "2026",
    location: "Den Haag, Netherlands",
    category: "International",
    shortLabel: "DH26",
    accent: "#f2a321",
    result: "Winners",
    description:
      "First prize at the 9th Mela of the Indian Sports & Cultural Club in Den Haag. A title won abroad, against the Desi teams of the Netherlands.",
    facts: [
      { label: "Result", value: "1st prize" },
      { label: "Date", value: "12 July 2026" },
      { label: "Venue", value: "Den Haag, Netherlands" },
      { label: "Organiser", value: "Indian Sports & Cultural Club" },
    ],
    cover: "/images/trophies/mela-den-haag-2026.png",
    gallery: [],
  },
  {
    id: 2,
    slug: "posc-amsterdam-2026",
    title: "P.O.S.C. Tournament",
    year: "2026",
    location: "Amsterdam, Netherlands",
    category: "International",
    shortLabel: "AM26",
    accent: "#c9ccd4",
    result: "3rd place",
    description:
      "Third prize at the 2026 tournament of the Punjab Overseas Sports Club in Amsterdam, during the club’s summer tour of the Netherlands.",
    facts: [
      { label: "Result", value: "3rd prize" },
      { label: "Year", value: "2026" },
      { label: "Venue", value: "Amsterdam, Netherlands" },
      { label: "Organiser", value: "Punjab Overseas Sports Club" },
    ],
    cover: "/images/trophies/posc-amsterdam-2026.png",
    gallery: [],
  },
  {
    id: 3,
    slug: "diamond-club-brescia-2025",
    title: "Torneo Diamond Club",
    year: "2025",
    location: "Borgonato, Italy",
    category: "International",
    shortLabel: "BS25",
    accent: "#f2a321",
    result: "First participation",
    description:
      "Punjab F.C.’s first appearance at the Diamond Club Brescia tournament, in its 10th edition, played over two days in Borgonato, near Brescia. The squad did not reach the knockout stage, but came home with a participation trophy and a first taste of Italian football.",
    facts: [
      { label: "Result", value: "First participation" },
      { label: "Edition", value: "10th" },
      { label: "Date", value: "5–6 July 2025" },
      { label: "Venue", value: "Borgonato (BS), Italy" },
      { label: "Organiser", value: "Diamond Club Brescia" },
    ],
    cover: "/images/trophies/diamond-club-brescia-2025.png",
    gallery: [],
  },
  {
    id: 4,
    slug: "posc-amsterdam-2025",
    title: "P.O.S.C. Tournament",
    year: "2025",
    location: "Amsterdam, Netherlands",
    category: "International",
    shortLabel: "AM25",
    accent: "#3fb37f",
    result: "Winners",
    description:
      "First prize at the 2025 Punjab Overseas Sports Club tournament in Amsterdam: after a third place in 2023, Punjab F.C. went all the way.",
    facts: [
      { label: "Result", value: "1st prize" },
      { label: "Date", value: "15 June 2025" },
      { label: "Venue", value: "Amsterdam, Netherlands" },
      { label: "Organiser", value: "Punjab Overseas Sports Club" },
    ],
    cover: "/images/trophies/posc-amsterdam-2025.png",
    gallery: [],
  },
  {
    id: 5,
    slug: "tournoi-coubron-2025",
    title: "Tournoi de Coubron",
    year: "2025",
    location: "Coubron (93), France",
    category: "FSGT",
    shortLabel: "CB25",
    accent: "#3d6bff",
    result: "Champions",
    description:
      "Champions of the Coubron tournament in Seine-Saint-Denis, in 7-a-side football under the FSGT banner.",
    facts: [
      { label: "Result", value: "Champions" },
      { label: "Year", value: "2025" },
      { label: "Competition", value: "FSGT · 7-a-side" },
      { label: "Venue", value: "Coubron (93), France" },
    ],
    cover: "/images/trophies/tournoi-coubron-2025.png",
    gallery: [],
  },
  {
    id: 6,
    slug: "antwerp-sikh-league-2025",
    title: "Antwerp Sikh Amateur League",
    year: "2024/25",
    location: "Antwerp, Belgium",
    category: "League",
    shortLabel: "AN25",
    accent: "#c9ccd4",
    result: "1st place",
    description:
      "First place in the 2024–2025 Antwerpse Sikhse Amateurs Voetbal Liga in Belgium: a whole season on top, not just one day.",
    facts: [
      { label: "Result", value: "1st place" },
      { label: "Season", value: "2024–2025" },
      { label: "Competition", value: "Antwerpse Sikhse Amateurs Voetbal Liga" },
      { label: "Country", value: "Belgium" },
    ],
    cover: "/images/trophies/antwerp-sikh-league-2025.png",
    gallery: [],
  },
  {
    id: 7,
    slug: "dft-paris-2024",
    title: "Desi Football Tournament",
    year: "2024",
    location: "Paris, France",
    category: "Home tournament",
    shortLabel: "DFT24",
    accent: "#c0392b",
    result: "3rd edition",
    description:
      "The cup of the 3rd Desi Football Tournament, the club’s own event, bringing Desi teams from France and across Europe together in Paris.",
    facts: [
      { label: "Edition", value: "3rd" },
      { label: "Year", value: "2024" },
      { label: "Organiser", value: "Punjab F.C." },
    ],
    cover: "/images/trophies/dft-paris-2024.png",
    gallery: [],
  },
  {
    id: 8,
    slug: "den-haag-5th-tournament",
    title: "5th Den Haag Tournament",
    year: "2023",
    location: "Den Haag, Netherlands",
    category: "International",
    shortLabel: "DH5",
    accent: "#c0392b",
    result: "Winners",
    description:
      "Winners of the 5th tournament of the Indian Cultural & Sports Club in Den Haag: the first title in a story with Den Haag that continued all the way to the 2026 Mela.",
    facts: [
      { label: "Result", value: "1st prize" },
      { label: "Edition", value: "5th" },
      { label: "Date", value: "13 August 2023" },
      { label: "Venue", value: "Den Haag, Netherlands" },
      { label: "Organiser", value: "Indian Cultural & Sports Club" },
    ],
    cover: "/images/trophies/den-haag-5th-tournament.png",
    gallery: [],
  },
  {
    id: 9,
    slug: "posc-amsterdam-2023",
    title: "P.O.S.C. Tournament",
    year: "2023",
    location: "Amsterdam, Netherlands",
    category: "International",
    shortLabel: "AM23",
    accent: "#f2a321",
    result: "3rd place",
    description:
      "Third prize at the 2023 Punjab Overseas Sports Club tournament in Amsterdam, the start of a long story between the club and the Dutch Desi scene.",
    facts: [
      { label: "Result", value: "3rd prize" },
      { label: "Date", value: "23 July 2023" },
      { label: "Venue", value: "Amsterdam, Netherlands" },
      { label: "Organiser", value: "Punjab Overseas Sports Club" },
    ],
    cover: "/images/trophies/posc-amsterdam-2023.png",
    gallery: [],
  },
  {
    id: 10,
    slug: "indo-french-malakoff-2023",
    title: "Indo French Football Tournament",
    year: "2023",
    location: "Malakoff, France",
    category: "National",
    shortLabel: "MK23",
    accent: "#f2a321",
    result: "Winners",
    description:
      "Winners of the 2023 Indo French Football Tournament in Malakoff, on the edge of Paris, where the Indian and French football communities meet.",
    facts: [
      { label: "Result", value: "Winners" },
      { label: "Year", value: "2023" },
      { label: "Venue", value: "Malakoff, France" },
    ],
    cover: "/images/trophies/indo-french-malakoff-2023.png",
    gallery: [],
  },
  {
    id: 11,
    slug: "sher-e-punjab",
    title: "Sher-e-Punjab Cup",
    year: "2023",
    location: "Sher-e-Punjab F.A.",
    category: "Community",
    shortLabel: "SEP",
    accent: "#e2412f",
    result: "1st place",
    description:
      "First place in the tournament of the Sher-e-Punjab Football Association. The lion of Punjab on the medallion, the silver cup in Punjab F.C.’s cabinet.",
    facts: [
      { label: "Result", value: "1st place" },
      { label: "Year", value: "2023" },
      { label: "Organiser", value: "Sher-e-Punjab Football Association" },
    ],
    cover: "/images/trophies/sher-e-punjab.png",
    gallery: [],
  },
  {
    id: 12,
    slug: "fsgt93-coupe-consolante-2023",
    title: "FSGT 93 Consolation Cup",
    year: "2022/23",
    location: "Seine-Saint-Denis, France",
    category: "FSGT",
    shortLabel: "FS23",
    accent: "#c9ccd4",
    result: "Finalists",
    description:
      "Finalists of the departmental consolation cup of the FSGT 93, in 7-a-side football: the club’s first cup run in the federation.",
    facts: [
      { label: "Result", value: "Finalists" },
      { label: "Season", value: "2022/2023" },
      { label: "Competition", value: "Coupe Consolante Départementale · FSGT 93 Foot à 7" },
    ],
    cover: "/images/trophies/fsgt93-coupe-consolante-2023.png",
    gallery: [],
  },
  {
    id: 13,
    slug: "martyrs-memorial-2022",
    title: "Martyrs Memorial Tournament",
    year: "2022",
    location: "France",
    category: "National",
    shortLabel: "MM22",
    accent: "#f2a321",
    result: "Winners",
    description:
      "Winners of the 2022 annual tournament held in the sweet memory of the martyrs, presented by Punjab Sports Club France.",
    facts: [
      { label: "Result", value: "Winners" },
      { label: "Year", value: "2022" },
      { label: "Organiser", value: "Punjab Sports Club France" },
    ],
    cover: "/images/trophies/martyrs-memorial-2022.png",
    gallery: [],
  },
  {
    id: 14,
    slug: "vaisakhi-mela-2019",
    title: "Vaisakhi Mela",
    year: "2019",
    location: "Netherlands",
    category: "International",
    shortLabel: "VM19",
    accent: "#c9ccd4",
    result: "Winners",
    description:
      "First prize in the senior football tournament of the 2019 Vaisakhi Mela, the harvest festival celebrated by the Punjabi community.",
    facts: [
      { label: "Result", value: "1st prize · Senior football" },
      { label: "Year", value: "2019" },
      { label: "Category", value: "Senior football" },
      { label: "Event", value: "Vaisakhi Mela" },
      { label: "Country", value: "Netherlands" },
    ],
    cover: "/images/trophies/vaisakhi-mela-2019.png",
    gallery: [],
  },
]

export default function AchievementsPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = trophies[activeIndex]

  const visibleSlides = useMemo(() => {
    return trophies.map((trophy, index) => {
      const offset = index - activeIndex
      return { trophy, index, offset }
    })
  }, [activeIndex])

  const prev = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? trophies.length - 1 : prevIndex - 1
    )
  }

  const next = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === trophies.length - 1 ? 0 : prevIndex + 1
    )
  }

  return (
    <main className="min-h-screen bg-[#05070b] text-white">
      <section className="relative overflow-hidden border-b border-white/8 px-6 pb-16 pt-28 md:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(242,163,33,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(47,95,255,0.10),transparent_20%)]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,.75)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.75)_1px,transparent_1px)] [background-size:120px_120px]" />

        <div className="relative mx-auto max-w-[1500px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-[760px]"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#f2a321]">
              Trophies
            </div>
            <h1 className="mt-4 text-[44px] font-black uppercase leading-[0.92] tracking-[-0.04em] md:text-[76px]">
              14 trophies. <span className="text-[#f2a321]">One identity.</span>
            </h1>
            <p className="mt-5 max-w-[720px] text-[15px] leading-8 text-white/62 md:text-[17px]">
              From Paris to Amsterdam, Den Haag, Antwerp and Brescia: explore the 14 trophies
              that tell the story of Punjab F.C.
            </p>
          </motion.div>

          <div className="mt-12">
            <div className="relative h-[520px] overflow-hidden rounded-[28px] border border-white/8 bg-[#0a0d13] shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_18%,transparent_78%,rgba(255,255,255,0.02))]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,163,33,0.08),transparent_28%)]" />

              <div className="absolute left-5 top-5 z-30 flex gap-3">
                <button
                  onClick={prev}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80 transition hover:bg-white/10"
                >
                  Prev
                </button>
                <button
                  onClick={next}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80 transition hover:bg-white/10"
                >
                  Next
                </button>
              </div>

              <div className="absolute right-5 top-5 z-30 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">
                {activeIndex + 1} / {trophies.length}
              </div>

              <div className="relative h-full w-full [perspective:1800px]">
                {visibleSlides.map(({ trophy, index, offset }) => {
  if (Math.abs(offset) > 2) return null

  const isActive = index === activeIndex
  const baseX = offset * 270
  const scale = isActive ? 1 : Math.max(0.72, 1 - Math.abs(offset) * 0.12)
  const rotateY = isActive ? 0 : offset < 0 ? 20 : -20
  const opacity = isActive ? 1 : Math.max(0.18, 0.62 - Math.abs(offset) * 0.18)
  const zIndex = 30 - Math.abs(offset)

  return (
    <motion.button
      key={trophy.id}
      type="button"
      onClick={() => setActiveIndex(index)}
      className="absolute left-1/2 top-1/2 h-[420px] w-[320px] -translate-x-1/2 -translate-y-1/2 cursor-pointer text-left [transform-style:preserve-3d] md:h-[460px] md:w-[360px]"
      style={{ zIndex }}
      initial={false}
      animate={{
        x: baseX,
        scale,
        rotateY,
        opacity,
        y: isActive ? -8 : Math.abs(offset) * 12,
      }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      whileHover={isActive ? { y: -12, scale: 1.02 } : { y: -2 }}
    >
      <div className="relative h-full w-full">
        {/* halo lumineux */}
        <div
          className={`absolute inset-x-[18%] top-[10%] h-[180px] rounded-full blur-[55px] transition-all duration-300 ${
            isActive ? "opacity-100" : "opacity-40"
          }`}
          style={{
            background: `radial-gradient(circle, ${trophy.accent}55, transparent 70%)`,
          }}
        />

        {/* numéro de fond */}
        <div className="absolute right-[10%] top-[2%] text-[78px] font-black leading-none text-white/8 md:text-[96px]">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* catégorie */}
        <div className="absolute left-[8%] top-[6%] rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-white/70">
          {trophy.category}
        </div>

        {/* image trophée détourée */}
        <div className="absolute inset-x-0 top-[10%] h-[70%]">
          <Image
            src={trophy.cover}
            alt={trophy.title}
            fill
            className="object-contain object-center drop-shadow-[0_22px_45px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* infos */}
        <div className="absolute bottom-0 left-0 right-0 px-7 pb-7">
          <div
            className="mb-4 inline-flex rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.24em] text-black"
            style={{ backgroundColor: trophy.accent }}
          >
            {trophy.shortLabel}
          </div>

          <div className="text-[12px] uppercase tracking-[0.22em] text-white/45">
            {trophy.result} · {trophy.year}
          </div>

          <h2 className="mt-3 text-[28px] font-black uppercase leading-[0.92] tracking-[-0.03em] text-white md:text-[32px]">
            {trophy.title}
          </h2>
        </div>
      </div>
    </motion.button>
  )
})}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {trophies.map((trophy, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={trophy.id}
                  onClick={() => setActiveIndex(index)}
                  className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition ${
                    isActive
                      ? "border border-white/12 bg-white/8 text-white"
                      : "text-white/45 hover:bg-white/5 hover:text-white/75"
                  }`}
                >
                  {trophy.shortLabel}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-10 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden rounded-[24px] border border-white/8 bg-[#0b0e14]"
            >
              <div className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left md:px-8">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40">
                    {active.category}
                  </div>
                  <div className="mt-3 text-[28px] font-black uppercase leading-none tracking-[-0.03em] text-white md:text-[40px]">
                    {active.title}
                  </div>
                  <div className="mt-3 text-[13px] uppercase tracking-[0.18em] text-white/50">
                    {active.location} · {active.year}
                  </div>
                </div>

                <div
                  className="shrink-0 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-black"
                  style={{ backgroundColor: active.accent }}
                >
                  {active.result}
                </div>
              </div>

              <div className="border-t border-white/8 px-6 pb-8 pt-2 md:px-8">
                <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#f2a321]">
                      Description
                    </div>
                    <p className="mt-5 max-w-[680px] text-[15px] leading-8 text-white/64">
                      {active.description}
                    </p>

                    {active.facts.length > 0 && (
                      <>
                        <div className="mt-10 text-[11px] font-bold uppercase tracking-[0.28em] text-[#f2a321]">
                          Key facts
                        </div>
                        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                          {active.facts.map((fact, index) => (
                            <motion.div
                              key={fact.label}
                              initial={{ opacity: 0, x: -12 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{ duration: 0.28, delay: index * 0.04 }}
                              className="rounded-[14px] border border-white/8 bg-white/[0.03] px-5 py-4"
                            >
                              <dt className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/40">{fact.label}</dt>
                              <dd className="mt-1 text-[15px] leading-6 text-white/80">{fact.value}</dd>
                            </motion.div>
                          ))}
                        </dl>
                      </>
                    )}
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#f2a321]">
                      {active.gallery.length > 0 ? "Tournament gallery" : "The trophy"}
                    </div>

                    {active.gallery.length === 0 ? (
                      <div className="relative mt-5 h-[520px] overflow-hidden rounded-[18px] border border-white/8 bg-[radial-gradient(circle_at_50%_40%,rgba(242,163,33,0.14),#0b0e14_65%)]">
                        <Image
                          src={active.cover}
                          alt={active.title}
                          fill
                          sizes="(max-width: 1024px) 90vw, 600px"
                          className="object-contain p-8 drop-shadow-[0_22px_45px_rgba(0,0,0,0.5)]"
                        />
                      </div>
                    ) : (
                      <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        {active.gallery.map((src, index) => (
                          <motion.div
                            key={src}
                            initial={{ opacity: 0, y: 24, scale: 0.98 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.38, delay: index * 0.05 }}
                            whileHover={{ y: -4 }}
                            className={`group relative overflow-hidden rounded-[18px] border border-white/8 bg-[#11151d] ${
                              index === 0 ? "sm:col-span-2 h-[320px]" : "h-[260px]"
                            }`}
                          >
                            <Image
                              src={src}
                              alt={`${active.title} photo ${index + 1}`}
                              fill
                              className="object-cover transition duration-500 group-hover:scale-[1.03]"
                            />
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}```
