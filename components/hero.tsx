"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      {/* Background Stadium */}
      <Image
        src="/images/stadium.jpg"
        alt="FC Punjab Stadium"
        fill
        priority
        className="object-cover scale-110"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Light gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-bold tracking-tight"
        >
          THE KINETIC
          <span className="text-yellow-400 block">
            HERITAGE
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-xl text-gray-300 max-w-xl"
        >
          From Punjab to Paris — building a football legacy
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <button className="mt-10 px-8 py-4 bg-blue-600 hover:bg-blue-700 transition rounded-lg text-lg">
            Join the Club
          </button>
        </motion.div>

      </div>

    </section>
  )
}