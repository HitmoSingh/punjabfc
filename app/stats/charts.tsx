"use client"

// Graphiques de la page Statistiques (couleurs : ./colors.ts).
// La couleur n'est jamais seule : lettres W/D/L, libellés et position autour de zéro.
import Link from "next/link"
import { useMemo, useState } from "react"
import type { SportEasyMatch, SportEasyPlayer } from "@/scripts/sporteasy/types"
import { C } from "./colors"


const RESULT = {
  W: { label: "Win", color: C.win },
  D: { label: "Draw", color: C.draw },
  L: { label: "Loss", color: C.loss },
} as const

const fmtShort = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Europe/Paris" })

// ---------- anneau (part des victoires / nuls / défaites) ----------
export function Ring({ value, total, label, color }: { value: number; total: number; label: string; color: string }) {
  const pct = total ? value / total : 0
  const r = 42
  const len = 2 * Math.PI * r
  return (
    <figure className="flex flex-col items-center" aria-label={`${label}: ${value} of ${total}`}>
      <div className="relative h-28 w-28 md:h-32 md:w-32">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke={C.track} strokeWidth="8" />
          {pct > 0 && (
            <circle
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${pct >= 1 ? len : Math.max(pct * len - 4, 1)} ${len}`}
            />
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black tabular-nums text-white">{value}</span>
          <span className="text-[11px] font-semibold tabular-nums text-white/50">{Math.round(pct * 100)}%</span>
        </div>
      </div>
      <figcaption className="mt-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
        {label}
      </figcaption>
    </figure>
  )
}

// ---------- donut buts marqués / encaissés ----------
export function GoalsDonut({ goalsFor, goalsAgainst }: { goalsFor: number; goalsAgainst: number }) {
  const [hover, setHover] = useState<"for" | "against" | null>(null)
  const total = goalsFor + goalsAgainst
  const r = 40
  const len = 2 * Math.PI * r
  const gap = total && goalsFor && goalsAgainst ? 3 : 0
  const forLen = total ? (goalsFor / total) * len : 0
  const parts = [
    { key: "for" as const, label: "Scored", value: goalsFor, color: C.for, dash: forLen - gap, offset: 0 },
    { key: "against" as const, label: "Conceded", value: goalsAgainst, color: C.against, dash: len - forLen - gap, offset: -forLen },
  ]
  const shown = parts.find((p) => p.key === hover)
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-10">
      <div className="relative h-44 w-44">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={r} fill="none" stroke={C.track} strokeWidth="12" />
          {parts.map((p) => (
            <circle
              key={p.key}
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke={p.color}
              strokeWidth={hover === p.key ? 14 : 12}
              strokeDasharray={`${Math.max(p.dash, 0)} ${len}`}
              strokeDashoffset={p.offset}
              className="cursor-default transition-[stroke-width]"
              onMouseEnter={() => setHover(p.key)}
              onMouseLeave={() => setHover(null)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black tabular-nums text-white">{shown ? shown.value : total}</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
            {shown ? `${shown.label} · ${Math.round((shown.value / total) * 100)}%` : "Total goals"}
          </span>
        </div>
      </div>
      <ul className="space-y-3">
        {parts.map((p) => (
          <li
            key={p.key}
            className="flex items-center gap-3"
            onMouseEnter={() => setHover(p.key)}
            onMouseLeave={() => setHover(null)}
          >
            <span className="h-3 w-3 rounded-sm" style={{ background: p.color }} />
            <span className="w-24 text-sm text-white/60">{p.label}</span>
            <span className="text-2xl font-black tabular-nums text-white">{p.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---------- histogramme des écarts de score ----------
export function MarginChart({ margins }: { margins: { diff: number; count: number }[] }) {
  const [hover, setHover] = useState<number | null>(null)
  const max = Math.max(1, ...margins.map((m) => m.count))
  const ticks = Array.from(new Set([0, Math.ceil(max / 2), max]))
  const H = 220
  const active = margins.find((m) => m.diff === hover)
  return (
    <div>
      <div className="relative flex gap-2">
        <div className="relative w-5 shrink-0 text-right text-[10px] tabular-nums text-white/35" style={{ height: H }}>
          {ticks.map((t) => (
            <span key={t} className="absolute right-0 -translate-y-1/2" style={{ top: H - (t / max) * H }}>
              {t}
            </span>
          ))}
        </div>
        <div className="relative flex-1" style={{ height: H }}>
          {ticks.map((t) => (
            <div key={t} className="absolute inset-x-0 border-t border-white/[0.06]" style={{ top: H - (t / max) * H }} />
          ))}
          <div className="absolute inset-0 flex items-end gap-[2px]">
            {margins.map((m) => {
              const color = m.diff > 0 ? C.win : m.diff < 0 ? C.loss : C.draw
              return (
                <div
                  key={m.diff}
                  className="relative flex h-full flex-1 items-end justify-center"
                  onMouseEnter={() => setHover(m.diff)}
                  onMouseLeave={() => setHover(null)}
                >
                  <div
                    className="w-full max-w-[28px] rounded-t-[4px] transition-opacity"
                    style={{
                      height: m.count ? Math.max((m.count / max) * H, 3) : 0,
                      background: color,
                      opacity: hover == null || hover === m.diff ? 1 : 0.45,
                    }}
                  />
                </div>
              )
            })}
          </div>
          {active && (
            <div className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full rounded-lg border border-white/10 bg-[#151b27] px-3 py-2 text-xs whitespace-nowrap text-white shadow-xl">
              <b className="tabular-nums">{active.diff > 0 ? `+${active.diff}` : active.diff}</b>
              <span className="text-white/60"> goal difference · </span>
              <b className="tabular-nums">{active.count}</b>
              <span className="text-white/60"> {active.count === 1 ? "match" : "matches"}</span>
            </div>
          )}
        </div>
      </div>
      <div className="ml-7 mt-2 flex gap-[2px]">
        {margins.map((m) => (
          <span
            key={m.diff}
            className={`flex-1 text-center text-[10px] tabular-nums ${m.diff === 0 ? "font-bold text-white/70" : "text-white/35"}`}
          >
            {m.diff > 0 ? `+${m.diff}` : m.diff}
          </span>
        ))}
      </div>
      <div className="ml-7 mt-3 flex justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
        <span>← Lost by</span>
        <span>Won by →</span>
      </div>
    </div>
  )
}

// ---------- forme : 10 derniers matchs ----------
export function FormStrip({ matches }: { matches: SportEasyMatch[] }) {
  const [hover, setHover] = useState<string | null>(null)
  return (
    <div className="grid max-w-[440px] grid-cols-10 gap-1.5">
      {matches.map((m) => {
        const r = RESULT[m.result ?? "D"]
        return (
          <div
            key={m.id}
            className="relative aspect-square"
            onMouseEnter={() => setHover(m.id)}
            onMouseLeave={() => setHover(null)}
          >
            <span
              className="flex h-full w-full items-center justify-center rounded-full text-xs font-black sm:text-sm text-white"
              style={{ background: r.color }}
              aria-label={`${r.label} ${m.scoreFor}-${m.scoreAgainst} vs ${m.opponent}, ${fmtShort(m.date)}`}
            >
              {m.result}
            </span>
            {hover === m.id && (
              <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-lg border border-white/10 bg-[#151b27] px-3 py-2 text-xs whitespace-nowrap text-white shadow-xl">
                <div className="font-bold tabular-nums">
                  {m.scoreFor}–{m.scoreAgainst} vs {m.opponent}
                </div>
                <div className="text-white/55">{fmtShort(m.date)}</div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export function ResultBadge({ result }: { result: "W" | "D" | "L" | null }) {
  if (!result) return null
  return (
    <span
      className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black text-white"
      style={{ background: RESULT[result].color }}
      title={RESULT[result].label}
    >
      {result}
    </span>
  )
}

// ---------- classement des joueurs (triable) ----------
type SortKey = "played" | "wins" | "goals" | "assists" | "motm" | "rating" | "ga"
const COLUMNS: { key: SortKey; label: string; title: string }[] = [
  { key: "goals", label: "Goals", title: "Goals" },
  { key: "assists", label: "Ast", title: "Assists" },
  { key: "ga", label: "G+A", title: "Goals + assists" },
  { key: "motm", label: "MOTM", title: "Man of the match" },
  { key: "rating", label: "Rating", title: "Average rating (out of 10)" },
  { key: "played", label: "MP", title: "Matches played" },
  { key: "wins", label: "W", title: "Wins" },
]

const val = (p: SportEasyPlayer, k: SortKey) =>
  k === "rating" ? (p.rating?.avg ?? -1) : k === "ga" ? p.goals + p.assists : p[k]

export function PlayersTable({ players }: { players: SportEasyPlayer[] }) {
  const [sort, setSort] = useState<SortKey>("goals")
  const rows = useMemo(
    () => [...players].sort((a, b) => val(b, sort) - val(a, sort) || b.played - a.played || a.displayName.localeCompare(b.displayName)),
    [players, sort],
  )
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] text-sm">
        <thead>
          <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            <th className="w-10 py-3 text-left">#</th>
            <th className="sticky left-0 z-10 bg-[#0e121a] py-3 pr-3 text-left md:bg-transparent">Player</th>
            {COLUMNS.map((c) => (
              <th key={c.key} className="px-2 py-3 text-right" title={c.title} aria-sort={sort === c.key ? "descending" : "none"}>
                <button
                  type="button"
                  onClick={() => setSort(c.key)}
                  className={`uppercase tracking-[0.16em] transition hover:text-white ${sort === c.key ? "text-[#f9ba32]" : ""}`}
                >
                  {c.label}
                  {sort === c.key ? " ↓" : ""}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((p, i) => (
            <tr key={`${p.firstName}-${p.lastName}`} className="border-b border-white/[0.05] transition hover:bg-white/[0.03]">
              <td className="py-3 tabular-nums text-white/40">{i + 1}</td>
              <td className="sticky left-0 z-10 bg-[#0e121a] py-3 pr-3 font-semibold whitespace-nowrap text-white md:bg-transparent">
                {p.slug ? (
                  <Link href={`/team/${p.slug}`} className="hover:text-[#f9ba32]">
                    {p.displayName}
                  </Link>
                ) : (
                  p.displayName
                )}
              </td>
              {COLUMNS.map((c) => {
                const v = c.key === "rating" ? (p.rating ? p.rating.avg.toFixed(1) : "–") : val(p, c.key)
                return (
                  <td
                    key={c.key}
                    className={`px-2 py-3 text-right tabular-nums ${sort === c.key ? "font-bold text-white" : "text-white/65"}`}
                  >
                    {v}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
