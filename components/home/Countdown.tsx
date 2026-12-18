"use client"

import { useEffect, useState } from "react"
import { NEXT_MATCH } from "@/lib/home-data"

// "Next match" card of the hero. With no kickoff in lib/home-data.ts it says "to be announced" (no fake date).
export default function Countdown() {
  const kickoff = NEXT_MATCH.kickoff ? new Date(NEXT_MATCH.kickoff) : null
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const ms = kickoff && now !== null ? Math.max(0, kickoff.getTime() - now) : 0
  const pad = (n: number) => String(n).padStart(2, "0")
  const parts: [number, string][] = [
    [Math.floor(ms / 864e5), "Days"],
    [Math.floor(ms / 36e5) % 24, "Hours"],
    [Math.floor(ms / 6e4) % 60, "Min"],
    [Math.floor(ms / 1e3) % 60, "Sec"],
  ]

  return (
    <div className="match" id="match">
      <p className="eyebrow" style={{ fontSize: 11 }}>Next match · {NEXT_MATCH.team}</p>
      <p className="vs">
        Punjab F.C. <span style={{ color: "#7d776c" }}>vs</span> {NEXT_MATCH.opponent ?? "TBA"}
      </p>
      {kickoff ? (
        <>
          <p style={{ margin: 0, fontSize: 14, color: "var(--mute)" }}>
            {kickoff.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} ·{" "}
            {kickoff.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
          </p>
          <div className="cd" aria-live="off">
            {parts.map(([v, l]) => (
              <div key={l}>
                <b>{now === null ? "--" : pad(v)}</b>
                <small>{l}</small>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p style={{ margin: 0, fontSize: 14, color: "var(--mute)" }}>Date to be announced · follow the club on Instagram</p>
      )}
      <p className="note" style={{ margin: "14px 0 0", fontSize: 12 }}>From the SportEasy calendar</p>
    </div>
  )
}
