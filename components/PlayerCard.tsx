"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import type { Player } from "@/app/data/players"

export default function PlayerCard({
  player,
  index = 0,
}: {
  player: Player
  index?: number
}) {
  const [first, ...rest] = player.fullName.split(" ")
  const last = rest.join(" ")
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -4, transition: { duration: 0.14 } }}
      whileTap={{ scale: 0.99, transition: { duration: 0.14 } }}
      style={{ willChange: "transform" }}
    >
      <Link href={`/team/${player.slug}`}>
        <div className="group relative w-[250px] overflow-hidden rounded-[22px] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition">
          <div className="relative h-[290px] bg-[#f5f6fa]">
            <div className="absolute right-5 top-4 text-[88px] font-black leading-none text-[#dce1f0]">
              {player.number}
            </div>

            {player.image && (
              <Image
                src={player.image}
                alt={player.fullName}
                fill
                className="object-contain object-bottom transition duration-300 group-hover:scale-[1.03]"
              />
            )}
          </div>

          <div className="bg-white px-6 py-5">
            <div className="text-[18px] leading-none text-[#22263a]">
              {first}
            </div>
            <div className="mt-2 text-[28px] font-extrabold leading-none text-[#101320]">
              {last}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}