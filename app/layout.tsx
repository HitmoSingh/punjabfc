import "./globals.css"
import "./brand.css"
import type { Metadata } from "next"
import { Anton, Baloo_Paaji_2, Bebas_Neue, Montserrat, Yellowtail } from "next/font/google"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import SmoothScroll from "@/components/SmoothScroll"

// Brand typefaces (see HOME.md, "Direction artistique")
const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" })
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" })
const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" })
const script = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" })
const baloo = Baloo_Paaji_2({ weight: "800", subsets: ["gurmukhi", "latin"], variable: "--font-baloo", display: "swap" })

export const metadata: Metadata = {
  title: "Punjab F.C. · From Punjab to Paris",
  description: "Punjab Football Club, Paris. Founded in 2015, two teams, 14 trophies. #TogetherWeRoar",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${montserrat.variable} ${bebas.variable} ${script.variable} ${baloo.variable}`}
    >
      <body className="bg-[#050505] text-white antialiased">
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
