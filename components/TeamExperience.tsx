"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, LayoutGroup, motion } from "framer-motion"
import { players, type Player, type PlayerPosition } from "@/app/data/players"

type FilterKey = "all" | "goalkeepers" | "defenders" | "midfielders" | "forwards"

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "goalkeepers", label: "Goalkeepers" },
  { key: "defenders", label: "Defenders" },
  { key: "midfielders", label: "Midfielders" },
  { key: "forwards", label: "Forwards" },
]

const groups: Record<Exclude<FilterKey, "all">, PlayerPosition[]> = {
  goalkeepers: ["Goalkeeper"],
  defenders: ["Centre-back", "Right-back", "Left-back"],
  midfielders: ["Defensive midfielder", "Central midfielder", "Attacking midfielder"],
  forwards: ["Right winger", "Left winger", "Striker"],
}

function Portrait({ player, dark = false }: { player: Player; dark?: boolean }) {
  if (player.image) {
    return (
      <Image
        src={player.image}
        alt={player.fullName}
        fill
        sizes="(max-width: 768px) 90vw, 400px"
        className="object-contain object-bottom"
      />
    )
  }
  return (
    <div className={`absolute inset-0 flex items-center justify-center ${dark ? "text-white/10" : "text-[#171b33]/10"}`}>
      <span className="text-[90px] font-black tracking-[-0.08em] sm:text-[140px]">{player.number}</span>
    </div>
  )
}

function StatTile({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4 text-center">
      <div className="text-3xl font-black tabular-nums text-white md:text-4xl">{value}</div>
      <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/50">{label}</div>
    </div>
  )
}

function SquadCard({ player, onClick }: { player: Player; onClick: () => void }) {
  const names = player.fullName.split(" ")
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="group w-full text-left"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="relative">
        <div className="absolute inset-x-[10%] bottom-[64px] h-[100px] skew-x-[-8deg] bg-[#e7e8ea] sm:bottom-[82px] sm:h-[150px]" />
        <div className="relative h-[200px] sm:h-[290px]">
          <Portrait player={player} />
        </div>
        <div className="mt-2 grid grid-cols-[auto_1fr] items-end gap-2 sm:gap-3">
          <div className="text-[40px] font-black leading-[0.85] tracking-[-0.04em] text-[#5d7891] sm:text-[64px]">{player.number}</div>
          <div className="min-w-0 pb-1">
            <div className="truncate text-[11px] font-bold uppercase tracking-[0.08em] text-[#6885a0] sm:text-[13px]">{player.name}</div>
            <div className="break-words text-[15px] font-black uppercase sm:text-[21px] leading-[1] tracking-[-0.03em] text-[#171b33]">{names.slice(1).join(" ") || player.name}</div>
            <div className="mt-1 text-[11px] font-medium leading-tight text-[#6885a0] sm:mt-2 sm:text-[12px]">{player.position}</div>
          </div>
        </div>
      </div>
    </motion.button>
  )
}

export default function TeamExperience({ selectedSlug }: { selectedSlug: string | null }) {
  const router = useRouter()
  const [filter, setFilter] = useState<FilterKey>("all")
  const filteredPlayers = useMemo(
    () => filter === "all" ? players : players.filter((p) => groups[filter].includes(p.position)),
    [filter]
  )
  const selectedPlayer = players.find((p) => p.slug === selectedSlug) ?? null
  const openPlayer = (slug: string) => router.push(`/team/${slug}`)
  const closePlayer = () => router.push("/team")

  return (
    <LayoutGroup id="team-layout-shared">
      <main className="min-h-screen bg-[#f1f1f1] text-[#161a31]">
        <motion.div
          animate={{ opacity: selectedPlayer ? 0.14 : 1, scale: selectedPlayer ? 0.985 : 1 }}
          transition={{ duration: 0.2 }}
          className={selectedPlayer ? "pointer-events-none select-none" : ""}
        >
          <section className="px-6 pb-20 pt-28 md:px-12 xl:px-24">
            <div className="mx-auto max-w-[1500px]">
              <h1 className="text-[56px] font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#171b33] md:text-[84px]">Squad</h1>
              <div className="mt-6 text-[32px] font-black uppercase tracking-[-0.03em] text-[#171b33] md:text-[52px]">2026/27</div>
              <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-b sm:gap-8 border-[#d6d8dd] pb-4">
                {filters.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setFilter(item.key)}
                    type="button"
                    className={`relative pb-3 text-[14px] font-black uppercase tracking-[0.06em] transition ${filter === item.key ? "text-[#171b33]" : "text-[#6885a0]"}`}
                  >
                    {item.label}
                    {filter === item.key && <motion.div layoutId="team-filter-underline" className="absolute bottom-0 left-0 h-[3px] w-full bg-[#171b33]" />}
                  </button>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-10 lg:grid-cols-3 xl:grid-cols-4">
                {filteredPlayers.map((player) => <SquadCard key={player.slug} player={player} onClick={() => openPlayer(player.slug)} />)}
              </div>
            </div>
          </section>
        </motion.div>

        <AnimatePresence mode="wait">
          {selectedPlayer && (
            <motion.section
              key={selectedPlayer.slug}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              data-lenis-prevent
              className="fixed inset-0 z-40 overflow-y-auto bg-[radial-gradient(circle_at_top,rgba(26,150,210,0.14),transparent_25%),linear-gradient(180deg,#07111a,#07111a)] pt-[90px] text-white"
            >
              <div className="mx-auto max-w-[1680px] px-5 pb-10 pt-2 md:px-8">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <button onClick={closePlayer} type="button" className="text-[14px] font-semibold text-white/75 transition hover:text-white">← Back to squad</button>
                  <span className="text-right text-[12px] uppercase tracking-[0.12em] text-white/55">{selectedPlayer.fullName} / Stats</span>
                </div>
                <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1fr]">
                  <div className="grid gap-5 sm:grid-cols-[100px_1fr]">
                    <div className="text-[100px] font-black leading-none tracking-[-0.06em] md:text-[120px]">{selectedPlayer.number}</div>
                    <div>
                      <div className="relative h-[350px] md:h-[440px]"><Portrait player={selectedPlayer} dark /></div>
                      <h2 className="mt-5 break-words text-[42px] font-black uppercase leading-[0.95] tracking-[-0.04em] md:text-[60px]">{selectedPlayer.fullName}</h2>
                      <div className="mt-4 text-[24px] font-black uppercase text-[#f9ba32]">{selectedPlayer.position}</div>
                      {selectedPlayer.captain && <div className="mt-2 text-sm font-bold uppercase tracking-widest text-[#f9ba32]">Captain</div>}
                      <div className="mt-6 space-y-2 text-[15px] text-white/70">
                        <p>Preferred foot: <span className="text-white">{selectedPlayer.foot ?? "Not specified"}</span></p>
                        <p>Height: <span className="text-white">{selectedPlayer.height ? `${selectedPlayer.height} cm` : "Not specified"}</span></p>
                        {selectedPlayer.birth && <p>Date of birth: <span className="text-white">{selectedPlayer.birth}</span></p>}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-5 text-xl font-black uppercase tracking-wide">Stats {selectedPlayer.stats?.season ?? "2025/2026"}</h3>
                    {selectedPlayer.stats ? (
                      <>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                          <StatTile label="Matches played" value={selectedPlayer.stats.played} />
                          <StatTile label="Goals" value={selectedPlayer.stats.goals} />
                          <StatTile label="Assists" value={selectedPlayer.stats.assists} />
                          <StatTile label="Wins" value={selectedPlayer.stats.wins} />
                          <StatTile label="Draws" value={selectedPlayer.stats.draws} />
                          <StatTile label="Losses" value={selectedPlayer.stats.losses} />
                          <StatTile label="Man of the match" value={selectedPlayer.stats.motm} />
                          <StatTile label="Average rating" value={selectedPlayer.stats.avg.toFixed(1)} />
                        </div>
                        <p className="mt-5 text-xs text-white/40">SportEasy data, 2025/2026 season. Missing stats are not estimated.</p>
                      </>
                    ) : (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-white/65">No stats available for the 2025/2026 season.</div>
                    )}
                  </div>
                </div>
                <div className="mt-10 border-t border-white/10 pt-6">
                  <div className="flex gap-3 overflow-x-auto pb-3">
                    {players.map((player) => (
                      <button
                        type="button"
                        key={player.slug}
                        onClick={() => openPlayer(player.slug)}
                        aria-label={`View ${player.fullName}`}
                        className={`relative h-[90px] w-[76px] shrink-0 overflow-hidden rounded-t-lg border transition ${player.slug === selectedPlayer.slug ? "border-white/50 bg-white/15" : "border-white/10 bg-white/5 opacity-60 hover:opacity-100"}`}
                      >
                        <Portrait player={player} dark />
                        <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1 text-[11px] font-bold text-white">{player.number}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </LayoutGroup>
  )
}
