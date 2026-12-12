import { Noto_Sans_Gurmukhi } from "next/font/google"

// « Punjab » écrit en gurmukhi (ਪੰਜਾਬ) dans les titres (home, Our Story) : police dédiée pour un rendu identique partout.
export const gurmukhi = Noto_Sans_Gurmukhi({ subsets: ["gurmukhi"], weight: ["800"], display: "swap" })
