"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { gurmukhi } from "@/app/fonts"

// Club facts: official 2025/26 season review and posts from @punjabfc.paris (December 2026).
const trophyCase = [
  { label: "Trophies won", value: "14" },
  { label: "Added in 2025/26", value: "2" },
  { label: "Founded", value: "2015" },
]

const seasonStats = [
  { label: "Matches", value: "38" },
  { label: "Goals", value: "315" },
  { label: "Assists", value: "153" },
  { label: "Wins", value: "61%" },
]

const timeline = [
  {
    year: "2015",
    title: "Foundation",
    text: "Punjab Football Club is born in Paris: a team of friends from the Punjabi community, carrying its roots onto French pitches.",
  },
  {
    year: "2025/26",
    title: "A record season",
    text: "38 matches, 315 goals, 153 assists and 61% wins. Two more trophies join the cabinet, bringing the total to 14.",
  },
  {
    year: "Aug 2026",
    title: "Host & tourer",
    text: "Punjab F.C. organises the 4th Desi Football Tournament in Bobigny, then takes its squad abroad for a tournament in Amsterdam.",
  },
  {
    year: "2026/27",
    title: "FSGT season",
    text: "After a preseason closed with a 14–3 win over Real Dugny, the squad enters the new FSGT season ready to compete.",
  },
]

const pillars = [
  {
    title: "Community",
    text: "Engineers, students, entrepreneurs: our players come from every walk of life and meet on the pitch as one family.",
  },
  {
    title: "Commitment",
    text: "Attendance, availability and respect for the team’s organisation. Every player matters, on and off the pitch.",
  },
  {
    title: "Winning Spirit",
    text: "From our neighbourhoods to competition pitches, we play every match to win and wear the badge with pride.",
  },
]

const partners = [
  { name: "ARCELEC", note: "Electrical expertise · Main shirt partner" },
  { name: "Airisflow.com", note: "Back-of-shirt partner" },
  { name: "IamDesiMag", note: "Media partner · DFT 2026" },
]

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-[#05070b] text-white">
      <div className="relative w-full overflow-hidden">
        <BackgroundGrid />
        <HeroSection />
        <HighlightsSection />
        <CampaignSection />
        <KitSection />
        <PillarsSection />
        <FinalCTA />
        <FooterSection />
      </div>
    </main>
  )
}

function BackgroundGrid() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(31,93,255,0.08),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,153,0,0.05),transparent_18%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.8)_1px,transparent_1px)] [background-size:120px_120px]" />
    </>
  )
}

function HeroSection() {
  return (
    <section className="relative z-10 w-full">
      <div className="relative min-h-[760px] w-full overflow-hidden lg:h-[88vh] lg:max-h-[980px] border-y border-white/8 bg-black/20 shadow-[0_20px_70px_rgba(0,0,0,0.35)]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/bg-pattern.png"
            alt=""
            fill
            priority
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.66)_0%,rgba(5,7,11,0.24)_24%,rgba(5,7,11,0.16)_44%,rgba(5,7,11,0.58)_72%,rgba(5,7,11,0.96)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-72 bg-[linear-gradient(to_top,rgba(5,7,11,0.98),transparent)]" />
        </div>

        <div className="pointer-events-none absolute inset-0 z-[2] opacity-[0.045] [background-image:linear-gradient(rgba(255,255,255,.75)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.75)_1px,transparent_1px)] [background-size:110px_220px]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 0.62, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="pointer-events-none absolute inset-x-[18%] top-[18%] z-[7] h-[220px] rounded-full bg-[radial-gradient(circle,rgba(242,163,33,0.22),rgba(242,163,33,0.10)_40%,rgba(0,0,0,0)_72%)] blur-[36px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="pointer-events-none absolute inset-x-0 bottom-[-8px] top-[145px] z-[12] mx-auto w-[120%] max-w-[1280px] transform-gpu"
        >
          <div className="relative h-full w-full">
            <Image
              src="/images/team-hero.png"
              alt="The Punjab F.C. squad"
              fill
              className="object-contain object-center drop-shadow-[0_20px_45px_rgba(0,0,0,0.35)]"
            />

            <div className="absolute inset-x-[16%] bottom-[4%] h-[100px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(242,163,33,0.14),rgba(0,0,0,0)_70%)] blur-[32px]" />
            <div className="absolute inset-x-0 bottom-0 h-[240px] bg-[linear-gradient(to_top,rgba(5,7,11,0.98),rgba(5,7,11,0.62),transparent)]" />
          </div>
        </motion.div>

        <div className="absolute inset-y-0 left-0 z-[13] w-[42%] bg-[linear-gradient(90deg,rgba(5,7,11,0.95),rgba(5,7,11,0.48),transparent)]" />
        <div className="absolute inset-y-0 right-0 z-[13] w-[30%] bg-[linear-gradient(270deg,rgba(5,7,11,0.90),rgba(5,7,11,0.38),transparent)]" />
        {/* Mobile : voile sombre derrière le texte, posé sur la photo de l'équipe. */}
        <div className="absolute inset-0 z-[14] bg-[linear-gradient(to_top,rgba(5,7,11,0.97)_0%,rgba(5,7,11,0.9)_45%,rgba(5,7,11,0.35)_72%,transparent_88%)] lg:hidden" />

        <div className="relative z-20 flex min-h-[760px] items-end px-7 pb-14 pt-48 md:px-8 lg:h-full lg:min-h-0 lg:px-10 lg:pt-8">
          <div className="grid w-full items-end gap-8 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="self-end">
              <motion.div
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
                className="mb-5 inline-flex items-center gap-3"
              >
                <span className="h-px w-10 bg-[#f2a321]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-[#f1bf43]">
                  Est. 2015 · Paris
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                aria-label="Punjab to Paris"
                className="max-w-[520px] text-[56px] font-black uppercase leading-[0.94] tracking-[-0.05em] text-white md:text-[92px]"
              >
                <span lang="pa" className={`${gurmukhi.className} tracking-normal text-[#f2a321]`}>
                  ਪੰਜਾਬ
                </span>
                <br />
                to <span className="text-[#1238ff]">Paris</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12 }}
                className="mt-5 max-w-[430px] text-[16px] leading-8 text-white/58"
              >
                Rooted in Punjab, representing in Paris. From our neighbourhoods
                to competition pitches, 14 trophies won together. Together We Roar.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.18 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  href="/story"
                  className="rounded-md bg-[#f28c28] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white shadow-[0_10px_24px_rgba(242,140,40,0.25)] transition hover:brightness-110"
                >
                  Our story
                </Link>
                <Link
                  href="/team"
                  className="rounded-md border border-white/10 bg-white/5 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white/85 transition hover:bg-white/10"
                >
                  Meet the squad
                </Link>
              </motion.div>
            </div>

            <div className="flex items-end justify-end">
              <motion.div
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                className="w-full max-w-[310px] rounded-[10px] border border-white/8 bg-[#17181c]/84 p-6 shadow-[0_16px_36px_rgba(0,0,0,0.25)] backdrop-blur-sm"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="h-[74px] w-[2px] bg-[#dca530]" />
                  <div className="text-[20px] font-black uppercase text-[#f1bf43]">
                    Trophy Cabinet
                  </div>
                </div>

                <div className="space-y-4">
                  {trophyCase.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between border-b border-white/6 pb-3 text-[12px] uppercase tracking-[0.08em]"
                    >
                      <span className="text-white/45">{item.label}</span>
                      <span className="font-extrabold text-white">
                        {item.value}
                      </span>
                    </div>
                  ))}
                  <Link
                    href="/achievements"
                    className="inline-block pt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#f1bf43] transition hover:text-white"
                  >
                    See the trophies →
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HighlightsSection() {
  return (
    <section className="relative z-10 w-full px-6 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        {/* Pas encore de photo de match : fond graphique. Pour en mettre une, ajouter ici une <Image fill> + le voile sombre. */}
        <div className="relative min-h-[330px] overflow-hidden rounded-[8px] border border-white/8 bg-[#10141b]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(242,163,33,0.22),transparent_45%),radial-gradient(circle_at_10%_100%,rgba(18,56,255,0.14),transparent_40%)]" />
          <div className="absolute inset-0 opacity-[0.05] [background-image:repeating-linear-gradient(90deg,#f2a321_0_28px,transparent_28px_56px)]" />

          <div className="relative z-10 flex min-h-[330px] flex-col justify-end p-7">
            <div className="mb-3 inline-flex w-fit rounded bg-[#f1b431] px-3 py-1 text-[9px] font-black uppercase tracking-[0.22em] text-black">
              Official 2025/26 Season Review
            </div>

            <h2 className="max-w-[460px] text-[32px] sm:text-[42px] font-black uppercase leading-[0.92] tracking-[-0.03em] text-white">
              A season built
              <br />
              together
            </h2>

            <p className="mt-3 max-w-[520px] text-[14px] leading-7 text-white/68">
              Every goal, every assist, every match. Numbers that reflect the
              commitment, hard work and collective spirit behind Punjab F.C.
            </p>

            <div className="mt-6 grid max-w-[560px] grid-cols-4 gap-3">
              {seasonStats.map((stat) => (
                <div key={stat.label} className="border-l border-[#f2a321]/60 pl-3">
                  <div className="text-[28px] font-black leading-none tracking-[-0.03em] text-white md:text-[34px]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-[9px] uppercase tracking-[0.22em] text-white/50">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <StatCard title="Trophy Cabinet" value="14" note="Two more cups lifted in the 2025/26 season" />
          <StatCard title="Desi Football Tournament" value="4th" note="Edition organised by Punjab F.C. in Bobigny, August 2026" gold />
        </div>
      </div>
    </section>
  )
}

function StatCard({
  title,
  value,
  note,
  gold,
}: {
  title: string
  value: string
  note: string
  gold?: boolean
}) {
  return (
    <div
      className={`relative min-h-[152px] overflow-hidden rounded-[8px] border border-white/8 p-7 ${
        gold ? "bg-[#f2a321] text-black" : "bg-[#25252a] text-white"
      }`}
    >
      <div className={`text-[10px] uppercase tracking-[0.25em] ${gold ? "text-black/55" : "text-white/35"}`}>
        {title}
      </div>
      <div className="mt-8 text-[52px] font-black tracking-[-0.04em]">{value}</div>
      <div className={`mt-3 text-[12px] leading-6 ${gold ? "text-black/70" : "text-white/55"}`}>{note}</div>
    </div>
  )
}

function CampaignSection() {
  return (
    <section className="relative z-10 w-full px-6 py-8 md:px-10">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[8px] border border-white/8 bg-[#0f1116] p-8">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">
            Our Journey
          </div>

          <div className="mt-8 space-y-6">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="grid gap-4 border-b border-white/6 pb-5 md:grid-cols-[110px_1fr]"
              >
                <div className="text-[12px] font-black uppercase tracking-[0.2em] text-white/35">
                  {item.year}
                </div>
                <div>
                  <div className="text-[24px] font-black uppercase text-white">
                    {item.title}
                  </div>
                  <p className="mt-2 text-[14px] leading-7 text-white/58">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-[8px] border border-white/8 bg-[#0d0f14] p-8">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/35">
            Philosophy
          </div>

          <blockquote className="mt-8 text-[34px] font-black uppercase leading-[1] tracking-[-0.03em] text-white">
            Pride. Identity.
            <br />
            <span className="text-[#f2a321]">Heritage.</span>
          </blockquote>

          <p className="mt-6 text-[14px] leading-7 text-white/58">
            More than a team: a meeting point between Punjabi culture and
            Parisian football. On the pitch we compete; around it we build a
            community, from our own tournament to every away trip.
          </p>

          <div className="mt-auto pt-8 text-[12px] uppercase tracking-[0.2em] text-white/35">
            #TogetherWeRoar
          </div>
        </div>
      </div>
    </section>
  )
}

function KitSection() {
  return (
    <section className="relative z-10 w-full px-6 py-8 md:px-10">
      <div className="grid grid-cols-1 items-center gap-10 border border-white/6 bg-[#16171b] px-5 py-10 sm:px-7 sm:py-12 lg:grid-cols-[1.15fr_0.85fr]">
        <Link
          href="/maillots"
          className="group relative block overflow-hidden rounded-[6px] bg-black shadow-[0_18px_40px_rgba(0,0,0,0.25)]"
        >
          <Image
            src="/images/vestiaire-3d.jpg"
            alt="The Punjab F.C. 2026/27 kits in the 3D locker room"
            width={2000}
            height={753}
            className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        <div className="min-w-0 max-w-[560px]">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">
            The Threads of Pride
          </div>
          <h2 className="mt-4 text-[34px] font-black uppercase leading-[0.92] tracking-[-0.04em] text-white sm:text-[46px] lg:text-[54px]">
            Rooted in Punjab.
            <br />
            <span className="text-[#f2a321]">Representing in Paris.</span>
          </h2>

          <p className="mt-6 text-[15px] leading-8 text-white/55">
            Yellow and black for the outfield, black and violet for the
            goalkeeper. ਪੰਜਾਬ inside the collar, the map of Punjab on the sleeve
            and the French flag on the cuff: every detail tells where we come
            from and who we play for.
          </p>

          <Link
            href="/maillots"
            className="mt-8 inline-block rounded-md bg-[#f2a321] px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-black transition hover:brightness-110"
          >
            Enter the 3D locker room
          </Link>
        </div>
      </div>
    </section>
  )
}

function PillarsSection() {
  return (
    <section className="relative z-10 w-full px-6 py-8 md:px-10">
      <div className="border border-white/6 bg-[#0d0f13] px-7 py-12">
        <div className="max-w-[560px]">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f2a321]">
            What We Stand For
          </div>
          <h2 className="mt-4 text-[34px] font-black uppercase leading-[0.94] tracking-[-0.03em] text-white sm:text-[44px]">
            Every player matters
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[8px] border border-white/8 bg-white/[0.03] p-6"
            >
              <div className="text-[18px] font-black uppercase text-white">
                {pillar.title}
              </div>
              <p className="mt-4 text-[14px] leading-7 text-white/56">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/6 pt-8">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/35">
            Partners
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {partners.map((partner) => (
              <div key={partner.name}>
                <div className="text-[22px] font-black uppercase tracking-[-0.01em] text-white">
                  {partner.name}
                </div>
                <div className="mt-1 text-[12px] text-white/45">{partner.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section className="relative z-10 w-full px-6 py-8 md:px-10">
      <div className="overflow-hidden rounded-[8px] bg-[#f2a321] px-8 py-14">
        <div className="max-w-[760px]">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-black/60">
            Together We Roar
          </div>
          <h2 className="mt-4 text-[34px] font-black uppercase leading-[0.94] tracking-[-0.03em] text-black sm:text-[46px]">
            Player, partner or supporter: join the pride.
          </h2>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-md bg-black px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-white transition hover:bg-black/85"
            >
              Contact the club
            </Link>
            <a
              href="https://www.instagram.com/punjabfc.paris/"
              target="_blank"
              rel="noopener"
              className="rounded-md border border-black/20 bg-black/5 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-black transition hover:bg-black/10"
            >
              Follow @punjabfc.paris
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function FooterSection() {
  return (
    <footer className="relative z-10 w-full px-6 pb-14 pt-8 md:px-10">
      <div className="border-t border-white/6 bg-[#0c0d10] px-7 py-14">
        <div className="text-[18px] font-black uppercase text-[#f2b22f]">
          Punjab F.C.
        </div>
        <p className="mt-5 max-w-[360px] text-[13px] leading-7 text-white/45">
          Punjab Football Club, Paris. From our neighbourhoods to competition
          pitches since 2015.
        </p>

        <div className="mt-12 border-t border-white/6 pt-6 text-[11px] uppercase tracking-[0.16em] text-white/25">
          © 2026 Punjab F.C. · Paris · Pride. Identity. Heritage.
        </div>
      </div>
    </footer>
  )
}