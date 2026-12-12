"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Achievements", href: "/achievements" },
  { label: "The Team", href: "/team" },
  { label: "Stats", href: "/stats" },
  { label: "Vestiaire 3D", href: "/maillots" },
  { label: "Our Story", href: "/story" },
  { label: "Contact", href: "/contact" },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-[#05070b]/92 shadow-[0_12px_40px_rgba(0,0,0,0.30)] backdrop-blur-md"
            : "border-white/6 bg-[#05070b]/60 backdrop-blur-sm"
        }`}
      >
        <div
          className={`mx-auto flex h-[72px] w-full max-w-[1600px] items-center justify-between px-5 transition-all duration-300 md:px-10 ${
            scrolled ? "xl:h-[82px]" : "xl:h-[110px]"
          }`}
        >
          <Link href="/" className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center xl:h-16 xl:w-16">
  <Image
    src="/images/logopfc.png"
    alt="Punjab FC"
    width={70}
    height={70}
    className="h-auto w-auto max-h-12 object-contain xl:max-h-16"
  />
</div>

            <div className="leading-none transition-all duration-300">
              <div className="text-[17px] font-black uppercase tracking-[0.22em] text-white">
                Punjab F.C.
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.24em] text-white/40">
                Paris
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 xl:flex">
            {navLinks.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-3 text-[12px] font-bold uppercase tracking-[0.18em] transition ${
                    active ? "text-white" : "text-white/68 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-[#f2a321]/25 bg-white/6"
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
            className="hidden rounded-md bg-[#f2a321] px-5 py-3 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition hover:brightness-110 xl:inline-flex"
          >
            Join
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            id="mobile-menu"
            className="fixed inset-x-0 top-[72px] z-40 max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-white/10 bg-[#05070b]/96 px-5 py-5 backdrop-blur-xl xl:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-xl px-4 py-4 text-[13px] font-semibold uppercase tracking-[0.16em] hover:bg-white/5 hover:text-white ${
                      active ? "bg-white/6 text-white" : "text-white/72"
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <Link
                href="/contact"
                className="mt-3 rounded-md bg-[#f2a321] px-4 py-4 text-center text-[12px] font-bold uppercase tracking-[0.18em] text-black"
              >
                Join the club
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}