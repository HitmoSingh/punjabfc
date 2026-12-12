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
  description: string
  schedule: string[]
  cover: string
  gallery: string[]
}

const trophies: Trophy[] = [
  {
    id: 1,
    slug: "elite-cup-2025",
    title: "Elite Cup",
    year: "2025",
    location: "Paris",
    category: "International",
    shortLabel: "EC25",
    accent: "#f2a321",
    description:
      "Une journée marquée par une forte intensité, une excellente cohésion d’équipe et une vraie maîtrise dans les temps forts du tournoi. FC Punjab a imposé son identité du premier match jusqu’à la finale.",
    schedule: [
      "09:00 — Accueil des équipes et briefing",
      "10:00 — Match d’ouverture et entrée réussie dans le tournoi",
      "12:30 — Qualification après une phase de groupes solide",
      "15:00 — Demi-finale remportée au mental",
      "18:00 — Finale maîtrisée et sacre du tournoi",
    ],
    cover: "/images/trophies/trophy-01-cover.png",
    gallery: [
      "/images/trophies/trophy-01-1.png",
      "/images/trophies/trophy-01-2.png",
      "/images/trophies/trophy-01-3.png",
      "/images/trophies/trophy-01-4.png",
    ],
  },
  {
    id: 2,
    slug: "heritage-shield-2025",
    title: "Heritage Shield",
    year: "2025",
    location: "Lyon",
    category: "National",
    shortLabel: "HS25",
    accent: "#4f8cff",
    description:
      "Un tournoi tactique, avec une montée en puissance progressive. L’équipe a trouvé son meilleur niveau dans les matchs à élimination directe.",
    schedule: [
      "08:30 — Réunion d’équipe et mise en place tactique",
      "10:15 — Premier succès avec clean sheet",
      "13:00 — Match clé remporté dans les dernières minutes",
      "16:10 — Demi-finale très disputée",
      "19:00 — Finale gagnée sur une prestation collective de haut niveau",
    ],
    cover: "/images/trophies/trophy-02-cover.png",
    gallery: [
      "/images/trophies/trophy-02-1.png",
      "/images/trophies/trophy-02-2.png",
      "/images/trophies/trophy-02-3.png",
      "/images/trophies/trophy-02-4.png",
    ],
  },
  {
    id: 3,
    slug: "kinetic-trophy-2024",
    title: "Kinetic Trophy",
    year: "2024",
    location: "Marseille",
    category: "Regional",
    shortLabel: "KT24",
    accent: "#ff8e4f",
    description:
      "Une victoire fondatrice pour le groupe, avec beaucoup d’émotion et un vrai message envoyé aux autres équipes sur l’ambition du club.",
    schedule: [
      "09:30 — Lancement du tournoi",
      "11:00 — Gros match référence en phase de groupes",
      "14:00 — Qualification anticipée",
      "17:00 — Demi-finale dominée physiquement",
      "20:00 — Trophée soulevé après une finale aboutie",
    ],
    cover: "/images/trophies/trophy-03-cover.png",
    gallery: [
      "/images/trophies/trophy-03-1.png",
      "/images/trophies/trophy-03-2.png",
      "/images/trophies/trophy-03-3.png",
      "/images/trophies/trophy-03-4.png",
    ],
  },
  {
    id: 4,
    slug: "paris-champions-2024",
    title: "Paris Champions",
    year: "2024",
    location: "Paris",
    category: "City Cup",
    shortLabel: "PC24",
    accent: "#a06cff",
    description:
      "Une journée symbolique à domicile, avec une forte présence du public et une performance qui a confirmé la montée en stature du club.",
    schedule: [
      "09:00 — Arrivée des équipes et accueil supporters",
      "10:30 — Départ fort avec un premier succès",
      "12:00 — Match nul stratégique pour sécuriser la qualification",
      "15:30 — Demi-finale gagnée aux tirs au but",
      "18:30 — Finale remportée dans une grosse ambiance",
    ],
    cover: "/images/trophies/trophy-04-cover.png",
    gallery: [
      "/images/trophies/trophy-04-1.png",
      "/images/trophies/trophy-04-2.png",
      "/images/trophies/trophy-04-3.png",
      "/images/trophies/trophy-04-4.png",
    ],
  },
  {
    id: 5,
    slug: "european-roots-cup-2024",
    title: "European Roots Cup",
    year: "2024",
    location: "Brussels",
    category: "International",
    shortLabel: "ER24",
    accent: "#2fd1a4",
    description:
      "Tournoi exigeant face à des profils variés. FC Punjab a su s’adapter à chaque adversaire et imposer sa personnalité dans les moments clés.",
    schedule: [
      "08:45 — Briefing match et repérage",
      "10:00 — Entrée sérieuse dans la compétition",
      "13:15 — Qualification obtenue sur un gros match défensif",
      "16:00 — Demi-finale avec grosse intensité",
      "19:20 — Finale contrôlée et victoire méritée",
    ],
    cover: "/images/trophies/trophy-05-cover.png",
    gallery: [
      "/images/trophies/trophy-05-1.png",
      "/images/trophies/trophy-05-2.png",
      "/images/trophies/trophy-05-3.png",
      "/images/trophies/trophy-05-4.png",
    ],
  },
  {
    id: 6,
    slug: "legacy-invitational-2024",
    title: "Legacy Invitational",
    year: "2024",
    location: "Lille",
    category: "Invitational",
    shortLabel: "LI24",
    accent: "#ffd447",
    description:
      "Un tournoi où l’équipe a affiché maturité et maîtrise émotionnelle, avec une vraie capacité à faire basculer les matchs.",
    schedule: [
      "09:15 — Mise en route du groupe",
      "11:10 — Deuxième match décisif",
      "13:40 — Qualification validée",
      "17:00 — Demi-finale remportée avec autorité",
      "19:10 — Finale serrée gagnée en fin de match",
    ],
    cover: "/images/trophies/trophy-06-cover.png",
    gallery: [
      "/images/trophies/trophy-06-1.png",
      "/images/trophies/trophy-06-2.png",
      "/images/trophies/trophy-06-3.png",
      "/images/trophies/trophy-06-4.png",
    ],
  },
  {
    id: 7,
    slug: "gold-standard-cup-2023",
    title: "Gold Standard Cup",
    year: "2023",
    location: "Nice",
    category: "Regional",
    shortLabel: "GS23",
    accent: "#ff6b6b",
    description:
      "Première grande confirmation du projet sportif, avec une équipe déjà très cohérente et redoutable dans les phases finales.",
    schedule: [
      "09:00 — Lancement du tournoi",
      "10:40 — Match référence offensif",
      "13:20 — Dernier match de poule solide",
      "16:30 — Demi-finale gagnée proprement",
      "18:45 — Finale remportée avec caractère",
    ],
    cover: "/images/trophies/trophy-07-cover.png",
    gallery: [
      "/images/trophies/trophy-07-1.png",
      "/images/trophies/trophy-07-2.png",
      "/images/trophies/trophy-07-3.png",
      "/images/trophies/trophy-07-4.png",
    ],
  },
  {
    id: 8,
    slug: "prestige-series-2023",
    title: "Prestige Series",
    year: "2023",
    location: "Milan",
    category: "International",
    shortLabel: "PS23",
    accent: "#5bd4ff",
    description:
      "Déplacement marquant à l’international. L’équipe a répondu présente avec beaucoup de personnalité et un état d’esprit irréprochable.",
    schedule: [
      "08:00 — Arrivée et repérage terrain",
      "09:45 — Premier match réussi",
      "12:45 — Gros duel remporté avec maîtrise",
      "16:20 — Demi-finale dans une grosse ambiance",
      "20:00 — Finale remportée à l’extérieur",
    ],
    cover: "/images/trophies/trophy-08-cover.png",
    gallery: [
      "/images/trophies/trophy-08-1.png",
      "/images/trophies/trophy-08-2.png",
      "/images/trophies/trophy-08-3.png",
      "/images/trophies/trophy-08-4.png",
    ],
  },
  {
    id: 9,
    slug: "unity-cup-2023",
    title: "Unity Cup",
    year: "2023",
    location: "Birmingham",
    category: "Community",
    shortLabel: "UC23",
    accent: "#8ee05a",
    description:
      "Une victoire importante dans un tournoi à forte dimension communautaire, parfaitement alignée avec l’identité du club.",
    schedule: [
      "09:20 — Cérémonie d’ouverture",
      "10:50 — Match maîtrisé malgré un début tendu",
      "13:10 — Qualification acquise",
      "15:40 — Demi-finale intense",
      "18:10 — Finale gagnée avec beaucoup de maîtrise",
    ],
    cover: "/images/trophies/trophy-09-cover.png",
    gallery: [
      "/images/trophies/trophy-09-1.png",
      "/images/trophies/trophy-09-2.png",
      "/images/trophies/trophy-09-3.png",
      "/images/trophies/trophy-09-4.png",
    ],
  },
  {
    id: 10,
    slug: "continental-crown-2023",
    title: "Continental Crown",
    year: "2023",
    location: "Amsterdam",
    category: "International",
    shortLabel: "CC23",
    accent: "#fca5ff",
    description:
      "Un tournoi très relevé qui a permis à FC Punjab de montrer sa qualité de jeu et sa capacité à performer sous pression.",
    schedule: [
      "08:30 — Activation et échauffement",
      "10:10 — Début de tournoi convaincant",
      "12:50 — Match charnière remporté",
      "16:10 — Demi-finale avec beaucoup d’intensité",
      "19:30 — Sacre après une finale complète",
    ],
    cover: "/images/trophies/trophy-10-cover.png",
    gallery: [
      "/images/trophies/trophy-10-1.png",
      "/images/trophies/trophy-10-2.png",
      "/images/trophies/trophy-10-3.png",
      "/images/trophies/trophy-10-4.png",
    ],
  },
  {
    id: 11,
    slug: "club-honours-cup-2022",
    title: "Club Honours Cup",
    year: "2022",
    location: "Paris",
    category: "Founding Era",
    shortLabel: "CH22",
    accent: "#ffb86b",
    description:
      "Un trophée important dans l’histoire du club, qui a servi de socle émotionnel et compétitif pour la suite du projet.",
    schedule: [
      "09:00 — Début du tournoi",
      "11:00 — Première victoire importante",
      "13:30 — Confirmation de la qualification",
      "16:00 — Demi-finale gagnée au courage",
      "18:00 — Premier grand titre du projet",
    ],
    cover: "/images/trophies/trophy-11-cover.png",
    gallery: [
      "/images/trophies/trophy-11-1.png",
      "/images/trophies/trophy-11-2.png",
      "/images/trophies/trophy-11-3.png",
      "/images/trophies/trophy-11-4.png",
    ],
  },
  {
    id: 12,
    slug: "kinetic-founders-trophy-2022",
    title: "Kinetic Founders Trophy",
    year: "2022",
    location: "Leicester",
    category: "Founding Era",
    shortLabel: "KF22",
    accent: "#6cc7ff",
    description:
      "Cette journée a fixé les standards du groupe : intensité, représentation et ambition. Un trophée fondateur dans l’ADN de FC Punjab.",
    schedule: [
      "08:45 — Mise en route collective",
      "10:20 — Match d’ouverture gagné",
      "13:00 — Qualification assurée",
      "16:15 — Demi-finale solide",
      "18:40 — Titre fondateur validé",
    ],
    cover: "/images/trophies/trophy-12-cover.png",
    gallery: [
      "/images/trophies/trophy-12-1.png",
      "/images/trophies/trophy-12-2.png",
      "/images/trophies/trophy-12-3.png",
      "/images/trophies/trophy-12-4.png",
    ],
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
              12 titles. <span className="text-[#f2a321]">One identity.</span>
            </h1>
            <p className="mt-5 max-w-[720px] text-[15px] leading-8 text-white/62 md:text-[17px]">
              Explore the 12 trophies that shaped FC Punjab.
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

          <div className="text-[13px] uppercase tracking-[0.22em] text-white/45">
            {trophy.location} — {trophy.year}
          </div>

          <h2 className="mt-3 text-[32px] font-black uppercase leading-[0.92] tracking-[-0.03em] text-white md:text-[38px]">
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
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left md:px-8"
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/40">
                    Tournament story
                  </div>
                  <div className="mt-3 text-[28px] font-black uppercase leading-none tracking-[-0.03em] text-white md:text-[40px]">
                    {active.title}
                  </div>
                  <div className="mt-3 text-[13px] uppercase tracking-[0.18em] text-white/50">
                    {active.location} — {active.year}
                  </div>
                </div>

                <div
                  className="rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-black"
                  style={{ backgroundColor: active.accent }}
                >
                  Open
                </div>
              </button>

              <div className="border-t border-white/8 px-6 pb-8 pt-2 md:px-8">
                <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#f2a321]">
                      Description
                    </div>
                    <p className="mt-5 max-w-[680px] text-[15px] leading-8 text-white/64">
                      {active.description}
                    </p>

                    <div className="mt-10 text-[11px] font-bold uppercase tracking-[0.28em] text-[#f2a321]">
                      Tournament timeline
                    </div>

                    <div className="mt-5 space-y-4">
                      {active.schedule.map((step, index) => (
                        <motion.div
                          key={step}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.28, delay: index * 0.04 }}
                          className="rounded-[14px] border border-white/8 bg-white/[0.03] px-5 py-4"
                        >
                          <div className="text-[14px] leading-7 text-white/72">
                            {step}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#f2a321]">
                      Tournament gallery
                    </div>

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
                            alt={`${active.title} gallery ${index + 1}`}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.08),rgba(5,7,11,0.55))]" />
                          <div className="absolute left-4 top-4 rounded-full border border-white/12 bg-black/30 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white/78">
                            Photo {index + 1}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </main>
  )
}