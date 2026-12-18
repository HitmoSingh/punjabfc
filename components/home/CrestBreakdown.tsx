"use client"

import { useEffect, useState } from "react"
import { CREST } from "@/lib/home-data"

// "The crest breakdown". The active part changes on click, and on scroll through the
// "pfc:crest" event sent by HomeMotion (pinned section, one step per part).
export default function CrestBreakdown() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onStep = (e: Event) => setActive((e as CustomEvent<number>).detail)
    window.addEventListener("pfc:crest", onStep)
    return () => window.removeEventListener("pfc:crest", onStep)
  }, [])

  const c = CREST[active]
  const zoom = c.swatches ? 1 : 1.4

  return (
    <section id="crest">
      <div className="wrap cgrid">
        <div className="cview">
          <div className="cimg" id="cimg" style={{ transformOrigin: `${c.x}% ${c.y}%`, transform: `scale(${zoom})` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/home/crest.png" alt="The Punjab F.C. crest" />
            {CREST.map((p, i) => (
              <button
                key={p.title}
                type="button"
                className={`hs${i === active ? " on" : ""}`}
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
                aria-label={p.title}
                onClick={() => setActive(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow">Punjab FC</p>
          <h2 style={{ marginTop: 14, fontSize: "clamp(52px,6.5vw,96px)" }}>
            The crest{" "}
            <br />
            <span style={{ color: "var(--gold)" }}>breakdown</span>
          </h2>
          <ol className="clist">
            {CREST.map((p, i) => (
              <li key={p.title}>
                <button type="button" className={i === active ? "on" : ""} onClick={() => setActive(i)} aria-pressed={i === active}>
                  <span className="n">0{i + 1}</span>
                  <span>
                    <b>{p.title}</b>
                    <p>{p.text}</p>
                    {p.swatches && (
                      <span className="sw">
                        {p.swatches.map((s) => (
                          <i key={s.hex} style={{ ["--c" as string]: s.hex }}>{s.name}</i>
                        ))}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
