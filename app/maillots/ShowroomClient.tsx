"use client"

import dynamic from "next/dynamic"

const Showroom = dynamic(
  () => import("@/components/showroom/Showroom"),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-screen items-center justify-center bg-[#080808]">
        <div className="text-center">
          <div className="mb-4 text-5xl font-black text-[#F9B932]">
            PUNJAB FC
          </div>

          <p className="text-sm uppercase tracking-[0.3em] text-white/60">
            Chargement du showroom 3D...
          </p>
        </div>
      </div>
    ),
  }
)

export default function ShowroomClient() {
  return <Showroom />
}