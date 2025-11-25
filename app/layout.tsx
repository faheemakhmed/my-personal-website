import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600", "700"] })

export const metadata: Metadata = {
  title: "Fahim Ahmed | Builder of Dev Tools",
  description: "Software builder. Currently creating Git for LLM Prompts. 6–8 month signature project.",
  generator: "fahim",
  keywords: ["developer", "builder", "dev tools", "LLM", "git", "software engineer"],
  viewport: {
    width: "device-width",
    initialScale: 1,
    userScalable: false,
    maximumScale: 1,
  },
  openGraph: {
    title: "Fahim Ahmed | Builder of Dev Tools",
    description: "Software builder. Currently creating Git for LLM Prompts.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
          :root {
            --font-sans: ${spaceGrotesk.style.fontFamily};
            --font-mono: ${ibmPlexMono.style.fontFamily};
          }
        `}</style>
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
