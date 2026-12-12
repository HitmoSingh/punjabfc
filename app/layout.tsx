import "./globals.css"
import Navbar from "@/components/navbar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-[#05070b] text-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}