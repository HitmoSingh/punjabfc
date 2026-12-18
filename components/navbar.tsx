"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { NAV_LINKS } from "@/lib/home-data"

// Site-wide navbar: one pill per page, the current page in Punjab Gold.
// Home sections are NOT in here: the home page has its own side rail (components/home/SectionRail.tsx).
export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-[#f9ba32]/15 bg-[#050505]/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-md"
            : "border-[#f9ba32]/10 bg-[#050505]/60 backdrop-blur-sm"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-6 transition-all duration-300 md:px-10 ${
            scrolled ? "h-[72px]" : "h-[82px]"
          }`}
        >
          <Link href="/" className="flex items-center gap-3">
            <Image src="/images/logopfc.png" alt="Punjab F.C. crest" width={52} height={52} className="h-12 w-12 object-contain" priority />
            <span className="font-[family-name:var(--font-anton)] text-[22px] uppercase tracking-[0.08em] text-white">Punjab F.C.</span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/5 bg-white/[0.06] p-1.5 xl:flex">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors ${
                    active ? "text-black" : "text-white/70 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[#f9ba32]"
                      transition={{ type: "spring", stiffness: 360, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          <Link
            href="/contact"
            className="hidden rounded-full border border-[#f9ba32]/70 px-5 py-2.5 text-[14px] font-semibold text-[#f9ba32] transition hover:bg-[#f9ba32] hover:text-black xl:inline-flex"
          >
            Join the pride
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Page scroll progress in the signature gradient (orange → gold → royal blue) */}
        <motion.div
          aria-hidden
          style={{ scaleX: progress, background: "var(--brand)" }}
          className="absolute bottom-[-1px] left-0 h-[3px] w-full origin-left"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed inset-x-0 top-[72px] z-40 border-b border-white/10 bg-[#050505]/96 px-6 py-5 backdrop-blur-xl xl:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-5 py-4 text-[15px] font-semibold ${
                    isActive(item.href) ? "bg-[#f9ba32] text-black" : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
