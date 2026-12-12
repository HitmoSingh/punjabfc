// Calculs de la page Statistiques à partir des fichiers écrits par le robot SportEasy.
import fcPunjab from "@/app/data/sporteasy/fc-punjab.json"
import mondayassos from "@/app/data/sporteasy/mondayassos.json"
import type { SportEasyMatch, SportEasyPlayer, SportEasyTeamData, TeamId } from "@/scripts/sporteasy/types"

export const TEAMS: { id: TeamId; label: string; data: SportEasyTeamData }[] = [
  { id: "fc-punjab", label: "Fc Punjab", data: fcPunjab as SportEasyTeamData },
  { id: "mondayassos", label: "MondayAssos", data: mondayassos as SportEasyTeamData },
]

export function getTeam(id: string) {
  return TEAMS.find((t) => t.id === id) ?? null
}

export type Streak = { length: number; from: string | null; to: string | null }

export type TeamStats = {
  played: number
  wins: number
  draws: number
  losses: number
  goalsFor: number
  goalsAgainst: number
  avgFor: number
  avgAgainst: number
  /** Écart de score → nombre de matchs, de l'écart le plus négatif au plus positif (valeurs manquantes à 0). */
  margins: { diff: number; count: number }[]
  last10: SportEasyMatch[]
  streaks: { wins: Streak; unbeaten: Streak; losses: Streak; winless: Streak }
  results: SportEasyMatch[]
  upcoming: SportEasyMatch[]
  /** Matchs passés dont le score n'a pas été saisi dans SportEasy. */
  missingScores: number
}

function longest(matches: SportEasyMatch[], ok: (m: SportEasyMatch) => boolean): Streak {
  let best: Streak = { length: 0, from: null, to: null }
  let start = 0
  for (let i = 0; i <= matches.length; i++) {
    if (i < matches.length && ok(matches[i])) continue
    const len = i - start
    if (len > best.length) best = { length: len, from: matches[start].date, to: matches[i - 1].date }
    start = i + 1
  }
  return best
}

export function computeTeamStats(data: SportEasyTeamData, now = new Date()): TeamStats | null {
  if (!data.matches) return null
  const all = [...data.matches].sort((a, b) => a.date.localeCompare(b.date))
  const results = all.filter((m) => m.played && m.scoreFor != null && m.scoreAgainst != null)
  const upcoming = all.filter((m) => !m.played && new Date(m.date) >= now)
  const missingScores = all.filter((m) => !m.played && new Date(m.date) < now).length

  const goalsFor = results.reduce((s, m) => s + m.scoreFor!, 0)
  const goalsAgainst = results.reduce((s, m) => s + m.scoreAgainst!, 0)
  const diffs = results.map((m) => m.scoreFor! - m.scoreAgainst!)
  const lo = Math.min(0, ...diffs)
  const hi = Math.max(0, ...diffs)
  const margins = Array.from({ length: hi - lo + 1 }, (_, i) => {
    const diff = lo + i
    return { diff, count: diffs.filter((d) => d === diff).length }
  })

  const n = results.length
  return {
    played: n,
    wins: results.filter((m) => m.result === "W").length,
    draws: results.filter((m) => m.result === "D").length,
    losses: results.filter((m) => m.result === "L").length,
    goalsFor,
    goalsAgainst,
    avgFor: n ? goalsFor / n : 0,
    avgAgainst: n ? goalsAgainst / n : 0,
    margins,
    last10: results.slice(-10),
    streaks: {
      wins: longest(results, (m) => m.result === "W"),
      unbeaten: longest(results, (m) => m.result !== "L"),
      losses: longest(results, (m) => m.result === "L"),
      winless: longest(results, (m) => m.result !== "W"),
    },
    results,
    upcoming,
    missingScores,
  }
}

/** Joueur le mieux classé selon une valeur (en cas d'égalité : moins de matchs joués). */
export function leader(players: SportEasyPlayer[], value: (p: SportEasyPlayer) => number | null) {
  const ranked = players
    .filter((p) => (value(p) ?? 0) > 0)
    .sort((a, b) => value(b)! - value(a)! || a.played - b.played)
  return ranked[0] ? { player: ranked[0], value: value(ranked[0])! } : null
}

const tz = "Europe/Paris"
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: tz })
export const fmtShort = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: tz })
export const fmtKickoff = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: tz,
  })
