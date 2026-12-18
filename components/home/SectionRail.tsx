"use client"

import { useEffect, useState } from "react"
import { HOME_SECTIONS } from "@/lib/home-data"

// Home-only side rail: one dot per home section, lit while the section is in view.
// It never replaces the main navbar (which links to pages).
export default function SectionRail() {
  const [active, setActive] = useState<string>(HOME_SECTIONS[0].id)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: "-45% 0px -54% 0px" },
    )
    HOME_SECTIONS.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <div id="rail" role="navigation" aria-label="Sections of the home page">
      {HOME_SECTIONS.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={active === s.id ? "on" : ""} aria-current={active === s.id ? "true" : undefined}>
          <span>{s.label}</span>
        </a>
      ))}
    </div>
  )
}
