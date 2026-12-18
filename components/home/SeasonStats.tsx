"use client"

import Link from "next/link"
import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import gsap from "gsap"
import { TEAMS, type Result } from "@/lib/home-data"

const COLORS: Record<Result, { bg: string; fg: string }> = {
  W: { bg: "#f9ba32", fg: "#0b0b0b" }, // gold
  D: { bg: "#3a4bff", fg: "#ffffff" }, // royal blue (readable)
  L: { bg: "#f27c27", fg: "#ffffff" }, // orange
}

function ring(w: number, d: number, l: number, k: number) {
  const t = w + d + l
  const a = (w / t) * 360 * k
  const b = a + (d / t) * 360 * k
  const c = 360 * k
  return `conic-gradient(#f9ba32 0 ${a}deg,#3a4bff ${a}deg ${b}deg,#f27c27 ${b}deg ${c}deg,#1d1a15 ${c}deg 360deg)`
}

// "Matchday never stops": SportEasy stats with a Fc Punjab / MondayAssos switch.
// Animates (ring, bars, pills, counters) the first time it is seen and on every team change.
export default function SeasonStats() {
  const [team, setTeam] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const seen = useRef(false)
  const t = TEAMS[team]
  const top = t.scorers[0][1]

  const play = () => {
    const el = root.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const ringEl = el.querySelector<HTMLElement>(".ring")
    const o = { k: 0 }
    gsap.to(o, { k: 1, duration: 1.3, ease: "power3.out", onUpdate: () => { if (ringEl) ringEl.style.background = ring(t.won, t.drawn, t.lost, o.k) } })
    gsap.from(el.querySelectorAll(".meter i, .sb i"), { scaleX: 0, duration: 1.1, ease: "power3.out", stagger: 0.08 })
    gsap.from(el.querySelectorAll(".pills span"), { scale: 0, duration: 0.5, ease: "back.out(2.4)", stagger: 0.06 })
    el.querySelectorAll<HTMLElement>("[data-to]").forEach((n) => {
      const to = Number(n.dataset.to)
      const v = { v: 0 }
      gsap.to(v, { v: to, duration: 1.4, ease: "power2.out", onUpdate: () => { n.textContent = String(Math.round(v.v)) } })
    })
  }

  // first reveal
  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen.current) { seen.current = true; play(); io.disconnect() }
    }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // team change
  useEffect(() => {
    if (seen.current) play()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team])

  return (
    <section id="stats" className="wrap">
      <div className="shead">
        <div>
          <p className="eyebrow"><span className="live" />Season 2026/27 · from SportEasy</p>
          <h2 style={{ marginTop: 14 }}>
            Matchday
            <br />
            <span style={{ color: "var(--gold)" }}>never stops</span>
          </h2>
        </div>
        <div className="tabs" role="tablist" aria-label="Team">
          {TEAMS.map((x, k) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              aria-selected={k === team}
              onClick={() => setTeam(k)}
              onKeyDown={(e: KeyboardEvent<HTMLButtonElement>) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") setTeam((team + 1) % TEAMS.length) }}
            >
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div className="bento" ref={root}>
        <div className="tile">
          <p>Record</p>
          <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 20 }}>
            <div className="ring" style={{ background: ring(t.won, t.drawn, t.lost, 1) }}>
              <div>
                <b data-to={t.played}>{t.played}</b>
                <small style={{ color: "#8f897d" }}>played</small>
              </div>
            </div>
            <div style={{ display: "grid", gap: 8, color: "#cfc9bd" }}>
              <span><b style={{ color: "#f9ba32" }}>{t.won}</b> wins</span>
              <span><b style={{ color: "#7d8aff" }}>{t.drawn}</b> draws</span>
              <span><b style={{ color: "#f27c27" }}>{t.lost}</b> losses</span>
            </div>
          </div>
        </div>

        <div className="tile">
          <p>Goals</p>
          <div style={{ display: "flex", gap: 30, marginTop: 16 }}>
            <div><div className="gl" style={{ color: "#f9ba32" }} data-to={t.scored}>{t.scored}</div><small style={{ color: "#cfc9bd" }}>scored</small></div>
            <div><div className="gl" data-to={t.conceded}>{t.conceded}</div><small style={{ color: "#cfc9bd" }}>conceded</small></div>
          </div>
          <div className="meter"><i style={{ transform: `scaleX(${t.scored / (t.scored + t.conceded)})` }} /></div>
        </div>

        <div className="tile">
          <p>Top scorers</p>
          <div style={{ display: "grid", gap: 14, marginTop: 18 }}>
            {t.scorers.map(([n, g]) => (
              <div key={n}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{n}</span>
                  <b style={{ fontFamily: "var(--font-anton),Impact,sans-serif", fontWeight: 400, fontSize: 18, color: "#f9ba32" }}>{g}</b>
                </div>
                <div className="sb"><i style={{ transform: `scaleX(${g / top})` }} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="tile" style={{ gridColumn: "1 / -1" }}>
          <p>{t.formTitle}</p>
          <div className="pills">
            {t.form.map((r, i) => (
              <span key={i} style={{ background: COLORS[r].bg, color: COLORS[r].fg }}>{r}</span>
            ))}
          </div>
          <p style={{ margin: "18px 0 0", color: "#cfc9bd" }}>{t.formNote}</p>
        </div>
      </div>

      <p className="note" style={{ marginTop: 16 }}>
        SportEasy figures as of 12 December 2026. <Link href="/team">See the squad →</Link>
      </p>
    </section>
  )
}
