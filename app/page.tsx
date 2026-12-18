import "./home.css"
import type { Metadata } from "next"
import { Champions, Dft, Film, Hero, JoinCta, Locker, OnTheRoad, SeasonNumbers, Story, Ticker, TrophyShelf } from "@/components/home/sections"
import CrestBreakdown from "@/components/home/CrestBreakdown"
import SeasonStats from "@/components/home/SeasonStats"
import SectionRail from "@/components/home/SectionRail"
import HomeMotion from "@/components/home/HomeMotion"

export const metadata: Metadata = {
  title: "Punjab F.C. · From Punjab to Paris",
  description: "Punjab Football Club, Paris. Founded in 2015, two teams, 14 trophies, hosts of the Desi Football Tournament. #TogetherWeRoar",
}

// Navbar and Footer come from app/layout.tsx (shared by every page).
// Section order = scroll order: keep HomeMotion last and keep the order in lib/home-data.ts (HOME_SECTIONS).
export default function HomePage() {
  return (
    <main className="pfc-home">
      <SectionRail />
      <Hero />
      <Ticker />
      <SeasonNumbers />
      <Film />
      <Story />
      <CrestBreakdown />
      <Champions />
      <TrophyShelf />
      <OnTheRoad />
      <Locker />
      <SeasonStats />
      <Dft />
      <JoinCta />
      <HomeMotion />
    </main>
  )
}
