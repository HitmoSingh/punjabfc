import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Reveal } from "@/components/reveal"
import { FormStrip, GoalsDonut, MarginChart, PlayersTable, ResultBadge, Ring } from "../charts"
import { C } from "../colors"
import { TEAMS, computeTeamStats, fmtDate, fmtKickoff, fmtShort, getTeam, leader, type Streak } from "../lib"

/** « Best avg rating » : seuls les joueurs ayant joué au moins ce nombre de matchs sont classés. */
const MIN_MATCHES_FOR_RATING = 7

export function generateStaticParams() {
  return TEAMS.map((t) => ({ team: t.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ team: string }> }): Promise<Metadata> {
  const team = getTeam((await params).team)
  return { title: team ? `${team.label} statistics · Punjab F.C.` : "Statistics · Punjab F.C." }
}

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`panel rounded-3xl p-6 md:p-8 ${className}`}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f9ba32]">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Tile({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
      <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">{label}</div>
      <div className="mt-2 text-4xl font-black tabular-nums text-white">{value}</div>
      {sub && <div className="mt-1 truncate text-sm text-white/55">{sub}</div>}
    </div>
  )
}

function StreakRow({ label, streak, color }: { label: string; streak: Streak; color: string }) {
  return (
    <div className="flex items-center gap-4 border-b border-white/[0.06] py-4 last:border-0">
      <span className="h-8 w-1 rounded-full" style={{ background: color }} />
      <div className="flex-1">
        <div className="text-sm font-semibold text-white">{label}</div>
        <div className="text-xs text-white/45">
          {streak.length && streak.from && streak.to
            ? streak.from === streak.to
              ? fmtDate(streak.from)
              : `${fmtShort(streak.from)} – ${fmtDate(streak.to)}`
            : "None yet"}
        </div>
      </div>
      <div className="text-right">
        <span className="text-3xl font-black tabular-nums text-white">{streak.length}</span>
        <span className="ml-1 text-xs text-white/45">{streak.length === 1 ? "match" : "matches"}</span>
      </div>
    </div>
  )
}

export default async function TeamStatsPage({ params }: { params: Promise<{ team: string }> }) {
  const team = getTeam((await params).team)
  if (!team) notFound()
  const { data } = team
  const stats = computeTeamStats(data)
  const players = data.players
  const next = stats?.upcoming[0]

  const leaders = [
    { label: "Top scorer", l: leader(players, (p) => p.goals), unit: "goals" },
    { label: "Top assists", l: leader(players, (p) => p.assists), unit: "assists" },
    { label: "Man of the match", l: leader(players, (p) => p.motm), unit: "awards" },
    { label: "Best avg rating", l: leader(players.filter((p) => p.played >= MIN_MATCHES_FOR_RATING), (p) => p.rating?.avg ?? null), unit: "avg" },
  ]

  return (
    <main className="container-shell py-14 md:py-20">
      <Reveal>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#f9ba32]">
              Season {data.season.replace("-", "/")}
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">Statistics</h1>
            <p className="mt-5 text-sm leading-7 text-white/60 md:text-base">
              Results, form and player rankings for every Punjab F.C. side, straight from the club&apos;s match
              records.
            </p>
          </div>
          <nav className="flex gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1" aria-label="Team">
            {TEAMS.map((t) => (
              <Link
                key={t.id}
                href={`/stats/${t.id}`}
                aria-current={t.id === team.id ? "page" : undefined}
                className={`rounded-full px-5 py-3 text-[12px] font-bold uppercase tracking-[0.16em] transition ${
                  t.id === team.id ? "bg-[#f9ba32] text-black" : "text-white/65 hover:text-white"
                }`}
              >
                {t.label}
              </Link>
            ))}
          </nav>
        </div>
      </Reveal>

      {!stats ? (
        <div className="panel mt-10 rounded-3xl p-8 text-white/60">Match data is not available yet for this team.</div>
      ) : (
        <>
          {next && (
            <Reveal delay={0.05}>
              <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-[#f9ba32]/25 bg-[#f9ba32]/[0.07] p-6 md:flex-row md:items-center md:justify-between md:p-8">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f9ba32]">Next match</div>
                  <div className="mt-2 text-2xl font-semibold text-white md:text-3xl">
                    {team.label} <span className="text-white/40">vs</span> {next.opponent}
                  </div>
                </div>
                <div className="text-sm text-white/65 md:text-right">
                  <div className="font-semibold text-white">{fmtKickoff(next.date)}</div>
                  <div>
                    {[next.competition, next.home === true ? "Home" : next.home === false ? "Away" : null, next.location]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <Reveal delay={0.05}>
              <Panel title="Record" className="h-full">
                <div className="flex items-baseline gap-3">
                  <span className="text-6xl font-black tabular-nums text-white">{stats.played}</span>
                  <span className="text-sm text-white/55">matches played</span>
                </div>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  <Ring value={stats.wins} total={stats.played} label="Wins" color={C.win} />
                  <Ring value={stats.draws} total={stats.played} label="Draws" color={C.draw} />
                  <Ring value={stats.losses} total={stats.played} label="Losses" color={C.loss} />
                </div>
              </Panel>
            </Reveal>
            <Reveal delay={0.1}>
              <Panel title="Goals" className="h-full">
                <GoalsDonut goalsFor={stats.goalsFor} goalsAgainst={stats.goalsAgainst} />
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <Tile label="Avg scored" value={stats.avgFor.toFixed(1)} sub="per match" />
                  <Tile label="Avg conceded" value={stats.avgAgainst.toFixed(1)} sub="per match" />
                </div>
              </Panel>
            </Reveal>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
            <Reveal delay={0.05}>
              <Panel title="Matches by goal difference" className="h-full">
                <MarginChart margins={stats.margins} />
              </Panel>
            </Reveal>
            <Reveal delay={0.1}>
              <Panel title="Form · last 10" className="h-full">
                <FormStrip matches={stats.last10} />
                <p className="mt-4 text-xs text-white/40">Oldest on the left, most recent on the right.</p>
                <div className="mt-6">
                  <StreakRow label="Longest winning run" streak={stats.streaks.wins} color={C.win} />
                  <StreakRow label="Longest unbeaten run" streak={stats.streaks.unbeaten} color={C.win} />
                  <StreakRow label="Longest losing run" streak={stats.streaks.losses} color={C.loss} />
                  <StreakRow label="Longest winless run" streak={stats.streaks.winless} color={C.loss} />
                </div>
              </Panel>
            </Reveal>
          </div>
        </>
      )}

      <Reveal delay={0.05}>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {leaders.map(({ label, l, unit }) => (
            <Tile
              key={label}
              label={label}
              value={l ? (unit === "avg" ? l.value.toFixed(1) : l.value) : "–"}
              sub={l?.player.displayName}
            />
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <Panel title="Player rankings" className="mt-6">
          <PlayersTable players={players} />
          <p className="mt-4 text-xs text-white/40">
            Click a column to sort. MP: matches played · Ast: assists · MOTM: man of the match · Rating: average
            out of 10, “–” when not rated. Best avg rating: players with at least {MIN_MATCHES_FOR_RATING} matches.
          </p>
        </Panel>
      </Reveal>

      {stats && (
        <Reveal delay={0.05}>
          <Panel title="Results" className="mt-6">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                    <th className="py-3">Date</th>
                    <th className="py-3">Opponent</th>
                    <th className="py-3">Competition</th>
                    <th className="py-3 text-right">Score</th>
                    <th className="w-10 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {[...stats.results].reverse().map((m) => (
                    <tr key={m.id} className="border-b border-white/[0.05]">
                      <td className="py-3 tabular-nums text-white/55">{fmtDate(m.date)}</td>
                      <td className="py-3 font-semibold text-white">
                        {m.opponent}
                        {m.home !== null && <span className="ml-2 text-xs font-normal text-white/40">{m.home ? "H" : "A"}</span>}
                      </td>
                      <td className="py-3 text-white/55">{m.competition}</td>
                      <td className="py-3 text-right font-bold tabular-nums text-white">
                        {m.scoreFor}–{m.scoreAgainst}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <ResultBadge result={m.result} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {stats.missingScores > 0 && (
              <p className="mt-4 text-xs text-white/40">
                {stats.missingScores} past {stats.missingScores === 1 ? "match has" : "matches have"} no score recorded
                and {stats.missingScores === 1 ? "is" : "are"} not counted.
              </p>
            )}
          </Panel>
        </Reveal>
      )}

      <p className="mt-8 text-xs text-white/35">
        Source: SportEasy · updated {fmtDate(data.updatedAt)}
      </p>
    </main>
  )
}
