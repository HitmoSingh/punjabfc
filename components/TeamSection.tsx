"use client"

import { motion } from "framer-motion"
import PlayerCard from "./PlayerCard"
import type { players } from "@/app/data/players"

export default function TeamSection({
  title,
  players,
}: {
  title: string
  players: Player[]
}) {
  return (
    <section className="mb-20">
      <motion.h2
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 text-[64px] font-black leading-none tracking-tight text-white/18"
      >
        {title}
      </motion.h2>

      <div className="flex flex-wrap gap-10">
        {players.map((player, index) => (
          <PlayerCard key={player.slug} player={player} index={index} />
        ))}
      </div>
    </section>
  )
}