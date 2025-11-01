import type React from "react"
import type { Metadata } from "next"
import { Orbitron, Cinzel as Pixel } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const orbitron = Orbitron({ subsets: ["latin"], weight: ["400", "700", "900"] })
const pixel = Pixel({ subsets: ["latin"], weight: "400" })

export const metadata: Metadata = {
  title: "HelpTechPG - Aprenda Programação",
  description:
    "Plataforma educacional sem fins lucrativos para aprender programação e acompanhar as tecnologias em alta.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${orbitron.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
