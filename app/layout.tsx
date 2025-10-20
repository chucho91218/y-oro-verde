import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Yerbas Ejemplo - Yerba Mate Natural de Misiones",
  description:
    "Yerbas naturales, suaves y elaboradas en Misiones, Argentina. 100% natural, sin TACC, secado artesanal.",
  keywords: "yerba mate, yerba natural, yerba argentina, yerba misiones, mate argentino",
  openGraph: {
    title: "Yerbas Ejemplo - Yerba Mate Natural de Misiones",
    description: "Yerbas naturales, suaves y elaboradas en Misiones, Argentina.",
    type: "website",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/hoja-de-yerba-mate-icono.jpg" />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${playfair.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
