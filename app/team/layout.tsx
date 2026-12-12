"use client"

import { useSelectedLayoutSegment } from "next/navigation"
import TeamExperience from "@/components/TeamExperience"

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const selectedSlug = useSelectedLayoutSegment()

  return (
    <>
      <TeamExperience selectedSlug={selectedSlug ?? null} />
      {children}
    </>
  )
}