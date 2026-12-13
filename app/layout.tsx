import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import "./globals.css"
import { siteConfig } from "@/site.config"

export const metadata: Metadata = {
  metadataBase: new URL(`${siteConfig.url}/`),
  title: {
    default: `${siteConfig.name} — Open Source`,
    template: `%s · ${siteConfig.name}`,
  },
  description:
    "Open-source organisation: tools that simply work. Projekte, ihr Nutzen und die Menschen dahinter.",
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.githubUrl }],
  keywords: ["open source", "github", "vibe coding", "projects", "contributors"],
  openGraph: {
    title: `${siteConfig.name} — Open Source`,
    description: "Werkzeuge, die einfach funktionieren. Offen für alle, die mitbauen wollen.",
    siteName: siteConfig.name,
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#06060a",
  colorScheme: "dark",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
