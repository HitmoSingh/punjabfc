"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null

/**
 * Smooth scrolling for the whole site (Lenis), driven by the GSAP ticker so the
 * ScrollTrigger animations of the home stay in sync. Off for visitors who ask
 * for reduced motion, and on touch screens, which already scroll natively.
 * A scrollable element inside the page (modal, list) needs `data-lenis-prevent`.
 */
export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const instance = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      allowNestedScroll: true,
    })
    lenis = instance
    instance.on("scroll", ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Links to "#section": the page grows while it scrolls (lazy images, pinned sections),
    // so the target is measured again on arrival and the scroll corrected if it moved.
    // The gap under the header is the CSS scroll-padding-top (brand.css), which Lenis applies.
    const goTo = (el: HTMLElement, tries = 3) =>
      instance.scrollTo(el, {
        onComplete: () => {
          const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
          const off = el.getBoundingClientRect().top - pad
          if (tries > 1 && Math.abs(off) > 2) goTo(el, tries - 1)
        },
      })
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="#"]')
      const el = a && a.hash.length > 1 ? document.getElementById(decodeURIComponent(a.hash.slice(1))) : null
      if (!el || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      history.pushState(null, "", a!.hash)
      goTo(el)
    }
    document.addEventListener("click", onClick)

    return () => {
      document.removeEventListener("click", onClick)
      gsap.ticker.remove(tick)
      instance.destroy()
      lenis = null
    }
  }, [])

  // A new page has a new height, and Next has already put the scroll back where it belongs:
  // Lenis takes that position as is, without animating from the previous page.
  useEffect(() => {
    if (!lenis) return
    lenis.resize()
    lenis.scrollTo(window.scrollY, { immediate: true, force: true })
  }, [pathname])

  return null
}
