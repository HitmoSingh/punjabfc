"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger, useGSAP)

type Scrubber = { v: HTMLVideoElement; want: number; have: number }

// Every scroll animation of the home page, created in PAGE ORDER.
// Pinned sections add scroll length to everything below them, so a trigger must never be created
// before a pinned section that sits above it. Add new sections in the same order as on the page.
// Renders nothing; mount it once, as the LAST child of <main className="pfc-home">.
export default function HomeMotion() {
  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll<HTMLVideoElement>("#fvid, #vid").forEach((v) => (v.controls = true))
      // Boucles en lecture automatique (célébration) : arrêtées, lecture à la demande.
      document.querySelectorAll<HTMLVideoElement>(".pfc-home video[autoplay]").forEach((v) => {
        v.pause()
        v.controls = true
      })
      document.querySelectorAll<HTMLElement>(".pfc-home .cap").forEach((c, i) => (c.style.opacity = i === 2 ? "1" : "0"))
      return
    }

    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s))
    const cleanups: (() => void)[] = []
    const on = <K extends keyof WindowEventMap>(el: Window | Element, ev: K | string, fn: (e: any) => void, opts?: AddEventListenerOptions) => {
      el.addEventListener(ev, fn, opts)
      cleanups.push(() => el.removeEventListener(ev, fn, opts))
    }
    const countUp = (els: HTMLElement[]) =>
      els.forEach((el) => {
        const to = Number(el.dataset.to), u = el.dataset.u || "", o = { v: 0 }
        gsap.to(o, { v: to, duration: 1.4, ease: "power2.out", onUpdate: () => { el.textContent = Math.round(o.v) + u } })
      })

    /* 1 · HERO — lines (never letters: Gurmukhi vowel signs must stay joined), then parallax layers */
    gsap.from("#l1, #l2 > span", { yPercent: 60, opacity: 0, rotate: 3, duration: 1, ease: "power4.out", stagger: 0.14, delay: 0.15 })
    gsap.from(".pfc-home .lede, .pfc-home .ctas, #match", { y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.6 })
    const heroST = { trigger: "#top", start: "top top", end: "bottom top", scrub: true }
    $$("#top [data-speed]").forEach((el) => gsap.to(el, { yPercent: 30 * Number(el.dataset.speed), ease: "none", scrollTrigger: heroST }))
    gsap.to("#glow", { scale: 1.4, opacity: 0.3, ease: "none", scrollTrigger: heroST })
    gsap.to("#l1", { xPercent: -18, ease: "none", scrollTrigger: heroST })
    gsap.to("#l2", { xPercent: 14, ease: "none", scrollTrigger: heroST })
    gsap.to("#match", { y: -80, ease: "none", scrollTrigger: heroST })
    const gx = gsap.quickTo("#glow", "x", { duration: 1.2 }), gy = gsap.quickTo("#glow", "y", { duration: 1.2 })
    const top = $("#top")
    if (top) on(top, "pointermove", (e: PointerEvent) => { gx((e.clientX / innerWidth - 0.5) * 160); gy((e.clientY / innerHeight - 0.5) * 80) })

    /* 2 · TICKER — speed and skew follow the scroll velocity and direction */
    const tr = $("#tick")
    let tx = 0, dir = 1, boost = 0
    ScrollTrigger.create({ onUpdate: (s: ScrollTrigger) => { dir = s.direction; boost = Math.min(Math.abs(s.getVelocity()) / 120, 18) } })
    const tick = () => {
      if (!tr) return
      const w = tr.scrollWidth / 3
      tx -= (1 + boost) * dir; boost *= 0.92
      if (tx < -w) tx += w
      if (tx > 0) tx -= w
      gsap.set(tr, { x: tx, skewX: -boost * 0.6 * dir })
    }
    gsap.ticker.add(tick)
    cleanups.push(() => gsap.ticker.remove(tick))

    /* 3 · 2025/26 NUMBERS */
    ScrollTrigger.create({ trigger: "#nums", start: "top 80%", once: true, onEnter: () => countUp($$("#nums b")) })
    gsap.from("#nums div", { y: 60, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "#nums", start: "top 85%" } })

    /* Scroll-scrubbed videos: a pinned section drives its video's currentTime (videos are all-keyframe encoded) */
    const scrubbers: Scrubber[] = []
    const scrub = (v: HTMLVideoElement | null) => {
      const o: Scrubber = { v: v as HTMLVideoElement, want: 0, have: 0 }
      if (v) { scrubbers.push(o); on(v, "loadedmetadata", () => ScrollTrigger.refresh()) }
      return o
    }
    const unlock = () => scrubbers.forEach((o) => o.v.play().then(() => o.v.pause()).catch(() => {}))
    on(window, "pointerdown", unlock, { once: true })
    on(window, "touchstart", unlock, { once: true, passive: true })
    const scrubTick = () =>
      scrubbers.forEach((o) => {
        const d = o.v.duration
        if (!d) return
        o.have += (o.want - o.have) * 0.18
        const t = Math.min(d - 0.05, o.have * d)
        if (Math.abs(o.v.currentTime - t) > 0.01) o.v.currentTime = t
      })
    gsap.ticker.add(scrubTick)
    cleanups.push(() => gsap.ticker.remove(scrubTick))

    /* 4 · FILM — pinned, scrubbed, the words slide in behind the video */
    const film = scrub($<HTMLVideoElement>("#fvid"))
    gsap.timeline({ scrollTrigger: { trigger: "#film", start: "top top", end: "+=2400", pin: true, scrub: true, onUpdate: (s: ScrollTrigger) => { film.want = s.progress } } })
      .fromTo("#fw", { scale: 0.62, borderRadius: 60 }, { scale: 1, borderRadius: 28, duration: 0.35, ease: "power2.out" }, 0)
      .fromTo("#fl", { xPercent: -60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .fromTo("#fr", { xPercent: 60, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.3 }, 0)
      .to("#fl", { xPercent: -30, opacity: 0.15, duration: 0.4 }, 0.6)
      .to("#fr", { xPercent: 30, opacity: 0.15, duration: 0.4 }, 0.6)

    /* 5 · STORY — pinned, the timeline slides sideways */
    const slides = $("#slides")
    if (slides) {
      const dist = () => slides.scrollWidth - innerWidth + 60
      const stTween = gsap.to(slides, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: "#story", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } })
      gsap.to("#sprog", { scaleX: 1, ease: "none", scrollTrigger: { trigger: "#story", start: "top top", end: () => "+=" + dist(), scrub: 0.6 } })
      $$(".pfc-home .slide").forEach((s) => {
        gsap.from(s.querySelector(".yr"), { xPercent: 40, ease: "none", scrollTrigger: { trigger: s, containerAnimation: stTween, start: "left right", end: "right left", scrub: true } })
        gsap.from(s, { rotate: 4, y: 60, opacity: 0.2, ease: "none", scrollTrigger: { trigger: s, containerAnimation: stTween, start: "left 95%", end: "left 55%", scrub: true } })
      })
    }
    gsap.from(".pfc-home .storyhead > *", { y: 50, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#story", start: "top 70%" } })

    /* 6 · CREST — pinned, one step per part (CrestBreakdown listens to "pfc:crest") */
    let step = -1
    ScrollTrigger.create({
      trigger: "#crest", start: "top top", end: "+=1800", pin: true,
      onUpdate: (st: ScrollTrigger) => {
        const i = Math.min(5, Math.floor(st.progress * 6))
        if (i !== step) { step = i; window.dispatchEvent(new CustomEvent("pfc:crest", { detail: i })) }
      },
    })
    gsap.from("#cimg img", { scale: 0.7, rotate: -8, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: "#crest", start: "top 70%" } })

    /* 7 · CHAMPIONS — pinned, the word rises from behind the trophies */
    gsap.timeline({ scrollTrigger: { trigger: "#champions", start: "top top", end: "+=1500", pin: true, scrub: 0.6 } })
      .fromTo("#cword", { yPercent: 70, scale: 0.86, opacity: 0 }, { yPercent: 0, scale: 1, opacity: 1, ease: "power2.out", duration: 0.6 }, 0)
      .fromTo("#cupM", { y: 120, scale: 1.18 }, { y: 0, scale: 1, ease: "power2.out", duration: 0.6 }, 0)
      .fromTo("#cupL", { xPercent: 60, y: 60, opacity: 0 }, { xPercent: 0, y: 0, opacity: 1, duration: 0.5 }, 0.15)
      .fromTo("#cupR", { xPercent: -60, y: 60, opacity: 0 }, { xPercent: 0, y: 0, opacity: 1, duration: 0.5 }, 0.15)
      .fromTo("#floor", { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 }, 0.05)
      .fromTo(".pfc-home .ctop", { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.35)
      .fromTo("#beamA", { xPercent: -30 }, { xPercent: 20, duration: 1 }, 0)
      .fromTo("#beamB", { xPercent: 30 }, { xPercent: -20, duration: 1 }, 0)
      .to("#cword", { yPercent: -12, duration: 0.4 }, 0.6)
    const champs = $("#champions")
    if (champs) on(champs, "pointermove", (e: PointerEvent) => gsap.to("#cupM", { rotationY: (e.clientX / innerWidth - 0.5) * 18, duration: 0.8, overwrite: "auto" }))

    /* 8 · TROPHY SHELF — rise in, 3D tilt on hover (no scroll drift: every trophy stays on its shelf line) */
    $$(".pfc-home .tro").forEach((t, i) => {
      gsap.from(t, { y: 140, opacity: 0, rotate: i % 2 ? 5 : -5, duration: 1, ease: "power3.out", scrollTrigger: { trigger: t, start: "top 92%" } })
      const w = t.querySelector<HTMLElement>(".tw")
      on(t, "pointermove", (e: PointerEvent) => {
        const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
        if (w) w.style.transform = `rotateY(${x * 26}deg) rotateX(${-y * 18}deg) scale(1.06)`
      })
      on(t, "pointerleave", () => { if (w) w.style.transform = "" })
    })
    gsap.from(".pfc-home .thead h2", { xPercent: -20, opacity: 0, ease: "none", scrollTrigger: { trigger: "#trophies", start: "top 90%", end: "top 40%", scrub: true } })

    /* 9 · ON THE ROAD — each photo drifts at its own depth, the image moves inside its frame */
    $$(".pfc-home .ph").forEach((f) => {
      const d = Number(f.dataset.d) || 0
      const st = { trigger: f, start: "top bottom", end: "bottom top", scrub: true }
      gsap.fromTo(f, { y: d }, { y: -d, ease: "none", scrollTrigger: st })
      gsap.fromTo(f.querySelector("img,video"), { yPercent: -15 }, { yPercent: 0, ease: "none", scrollTrigger: st })
      gsap.from(f, { clipPath: "inset(30% 30% 30% 30% round 22px)", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: f, start: "top 88%" } })
    })
    gsap.from(".pfc-home .rhead > *", { y: 50, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out", scrollTrigger: { trigger: "#road", start: "top 75%" } })

    /* 10 · LOCKER ROOM — pinned, scrubbed video, three captions in turn */
    const locker = scrub($<HTMLVideoElement>("#vid"))
    const caps = $$(".pfc-home .cap")
    gsap.timeline({ scrollTrigger: { trigger: "#locker", start: "top top", end: "+=2600", pin: true, scrub: true, onUpdate: (s: ScrollTrigger) => { locker.want = s.progress } } })
      .to(caps[0], { opacity: 0, y: -40, duration: 0.1 }, 0.28)
      .fromTo(caps[1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1 }, 0.33)
      .to(caps[1], { opacity: 0, y: -40, duration: 0.1 }, 0.6)
      .fromTo(caps[2], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.1 }, 0.66)
      .to({}, { duration: 0.24 })

    /* 11 · SEASON STATS — tiles rise in (the numbers themselves animate in SeasonStats.tsx) */
    gsap.from(".pfc-home .bento .tile", { y: 80, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".pfc-home .bento", start: "top 85%" } })

    /* 12 · DFT — the two words cross, the crest turns in the background */
    const dftST = { trigger: "#dft", start: "top bottom", end: "bottom top", scrub: true }
    gsap.fromTo("#d1", { xPercent: -60 }, { xPercent: 25, ease: "none", scrollTrigger: dftST })
    gsap.fromTo("#d2", { xPercent: 60 }, { xPercent: -25, ease: "none", scrollTrigger: dftST })
    gsap.fromTo("#ghost", { rotate: -30, scale: 0.8 }, { rotate: 30, scale: 1.2, ease: "none", scrollTrigger: dftST })

    /* 13 · JOIN BAND */
    gsap.from("#join", { scale: 0.9, borderRadius: 80, opacity: 0, ease: "none", scrollTrigger: { trigger: "#join", start: "top 95%", end: "top 55%", scrub: true } })

    /* Magnetic buttons */
    $$(".pfc-home .mag").forEach((b) => {
      const mx = gsap.quickTo(b, "x", { duration: 0.4 }), my = gsap.quickTo(b, "y", { duration: 0.4 })
      on(b, "pointermove", (e: PointerEvent) => { const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.3); my((e.clientY - r.top - r.height / 2) * 0.4) })
      on(b, "pointerleave", () => { mx(0); my(0) })
    })

    /* Recompute every trigger in page order once images and videos have their size */
    ScrollTrigger.sort()
    const refresh = () => { ScrollTrigger.sort(); ScrollTrigger.refresh() }
    if (document.readyState === "complete") requestAnimationFrame(refresh)
    else on(window, "load", refresh)

    return () => cleanups.forEach((f) => f())
  })

  return null
}
