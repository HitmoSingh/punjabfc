"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

type GoalLeader = {
  slug: string
  first: string
  last: string
  goals: number
  tone: "white" | "blue" | "green" | "dark" | "red" | "gold"
  image: string
  portrait: string
}

const players: GoalLeader[] = [
  {
    slug: "gurdit-singh",
    first: "Gurdit",
    last: "Singh",
    goals: 10,
    tone: "white",
    image: "/images/goal-leaders/gurdit-full.png",
    portrait: "/images/goal-leaders/gurdit-portrait.png",
  },
  {
    slug: "harman-singh",
    first: "Harman",
    last: "Singh",
    goals: 9,
    tone: "blue",
    image: "/images/goal-leaders/harman-full.png",
    portrait: "/images/goal-leaders/harman-portrait.png",
  },
  {
    slug: "amrit-singh",
    first: "Amrit",
    last: "Singh",
    goals: 8,
    tone: "green",
    image: "/images/goal-leaders/amrit-full.png",
    portrait: "/images/goal-leaders/amrit-portrait.png",
  },
  {
    slug: "arjan-singh",
    first: "Arjan",
    last: "Singh",
    goals: 8,
    tone: "dark",
    image: "/images/goal-leaders/arjan-full.png",
    portrait: "/images/goal-leaders/arjan-portrait.png",
  },
  {
    slug: "jasleen-singh",
    first: "Jasleen",
    last: "Singh",
    goals: 7,
    tone: "red",
    image: "/images/goal-leaders/jasleen-full.png",
    portrait: "/images/goal-leaders/jasleen-portrait.png",
  },
  {
    slug: "rohit-singh",
    first: "Rohit",
    last: "Singh",
    goals: 6,
    tone: "red",
    image: "/images/goal-leaders/rohit-full.png",
    portrait: "/images/goal-leaders/rohit-portrait.png",
  },
  {
    slug: "kiran-singh",
    first: "Kiran",
    last: "Singh",
    goals: 6,
    tone: "red",
    image: "/images/goal-leaders/kiran-full.png",
    portrait: "/images/goal-leaders/kiran-portrait.png",
  },
  {
    slug: "daljit-singh",
    first: "Daljit",
    last: "Singh",
    goals: 6,
    tone: "red",
    image: "/images/goal-leaders/daljit-full.png",
    portrait: "/images/goal-leaders/daljit-portrait.png",
  },
  {
    slug: "raj-singh",
    first: "Raj",
    last: "Singh",
    goals: 5,
    tone: "gold",
    image: "/images/goal-leaders/raj-full.png",
    portrait: "/images/goal-leaders/raj-portrait.png",
  },
  {
    slug: "inder-singh",
    first: "Inder",
    last: "Singh",
    goals: 5,
    tone: "white",
    image: "/images/goal-leaders/inder-full.png",
    portrait: "/images/goal-leaders/inder-portrait.png",
  },
]

const toneStyles: Record<
  GoalLeader["tone"],
  {
    panel: string
    glow: string
    text: string
    border: string
  }
> = {
  white: {
    panel:
      "bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(220,220,220,0.82))]",
    glow: "rgba(255,255,255,0.22)",
    text: "text-black/90",
    border: "border-white/60",
  },
  blue: {
    panel:
      "bg-[linear-gradient(180deg,rgba(43,114,255,0.95),rgba(24,66,164,0.82))]",
    glow: "rgba(80,145,255,0.28)",
    text: "text-white",
    border: "border-blue-300/40",
  },
  green: {
    panel:
      "bg-[linear-gradient(180deg,rgba(72,235,67,0.95),rgba(35,132,36,0.82))]",
    glow: "rgba(72,235,67,0.26)",
    text: "text-black/90",
    border: "border-lime-300/40",
  },
  dark: {
    panel:
      "bg-[linear-gradient(180deg,rgba(62,62,62,0.95),rgba(18,18,18,0.88))]",
    glow: "rgba(255,255,255,0.10)",
    text: "text-white",
    border: "border-white/20",
  },
  red: {
    panel:
      "bg-[linear-gradient(180deg,rgba(255,74,74,0.96),rgba(167,24,24,0.84))]",
    glow: "rgba(255,74,74,0.24)",
    text: "text-white",
    border: "border-red-300/40",
  },
  gold: {
    panel:
      "bg-[linear-gradient(180deg,rgba(255,218,104,0.96),rgba(199,153,39,0.84))]",
    glow: "rgba(255,218,104,0.24)",
    text: "text-black/90",
    border: "border-yellow-200/50",
  },
}

function GoalColumn({
  player,
  index,
}: {
  player: GoalLeader
  index: number
}) {
  const tone = toneStyles[player.tone]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="relative flex min-w-[118px] flex-1 items-end justify-center"
    >
      <Link href={`/team/${player.slug}`} className="group relative block h-[560px] w-full">
        <motion.div
          whileHover={{ y: -10 }}
          transition={{ duration: 0.22 }}
          className="relative h-full w-full"
        >
          <div
            className={`absolute left-1/2 top-0 h-[430px] w-[92px] -translate-x-1/2 rounded-t-[8px] border ${tone.border} ${tone.panel} shadow-[0_20px_40px_rgba(0,0,0,0.28)]`}
          >
            <div
              className="absolute inset-0 rounded-t-[8px] opacity-70 blur-2xl"
              style={{ background: tone.glow }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),transparent_26%,transparent_72%,rgba(0,0,0,0.10))]" />
            <div className="absolute inset-x-0 top-[95px] h-[190px] opacity-25">
              <Image
                src={player.portrait}
                alt={`${player.first} ${player.last}`}
                fill
                className="object-contain object-top grayscale"
              />
            </div>

            <div className={`absolute left-1/2 top-4 -translate-x-1/2 text-center ${tone.text}`}>
              <div className="text-[62px] font-black leading-none tracking-[-0.05em]">
                {player.goals}
              </div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em]">
                Goals
              </div>
            </div>
          </div>

          <motion.div
            whileHover={{ scale: 1.04, y: -8 }}
            transition={{ duration: 0.22 }}
            className="absolute bottom-0 left-1/2 z-20 h-[300px] w-[132px] -translate-x-1/2"
          >
            <Image
              src={player.image}
              alt={`${player.first} ${player.last}`}
              fill
              className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.36)]"
            />
          </motion.div>

          <div className="absolute bottom-[14px] left-1/2 h-[22px] w-[110px] -translate-x-1/2 rounded-full bg-black/35 blur-xl" />

          <motion.div
            initial={{ opacity: 0.82 }}
            whileHover={{ opacity: 1, scale: 1.03 }}
            className="absolute bottom-[108px] left-1/2 z-30 w-[140px] -translate-x-1/2 text-center"
          >
            <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/80">
              {player.first}
            </div>
            <div className="mt-1 text-[18px] font-black uppercase leading-none tracking-[-0.02em] text-white">
              {player.last}
            </div>
          </motion.div>
        </motion.div>
      </Link>
    </motion.div>
  )
}

export default function GoalLeadersBanner() {
  return (
    <section className="relative z-10 w-full px-6 py-10 md:px-10">
      <div className="overflow-hidden rounded-[24px] border border-white/8 bg-[radial-gradient(circle_at_top,rgba(85,130,255,0.10),transparent_24%),linear-gradient(180deg,#0b1118,#0a0f15)] px-6 py-8 shadow-[0_24px_80px_rgba(0,0,0,0.30)] md:px-10 md:py-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">
              Goal leaders
            </div>
            <h2 className="mt-3 text-[36px] font-black uppercase leading-[0.92] tracking-[-0.04em] text-white md:text-[62px]">
              The finishers
            </h2>
            <p className="mt-4 max-w-[620px] text-[15px] leading-8 text-white/58">
              The players who defined the season in front of goal. Hover to bring
              each profile to life, then click to open the full player detail.
            </p>
          </div>

          <Link
            href="/team"
            className="inline-flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition hover:bg-white/10"
          >
            View full squad
            <span className="text-[#f2a321]">→</span>
          </Link>
        </div>

        <div className="relative mt-10 overflow-x-auto pb-2">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.06),transparent_42%)]" />
          <div className="flex min-w-[1180px] items-end gap-2">
            {players.map((player, index) => (
              <GoalColumn key={player.slug} player={player} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}