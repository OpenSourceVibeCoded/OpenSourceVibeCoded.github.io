"use client"

import { useEffect } from "react"
import { Logo } from "@/components/Logo"
import { basePath } from "@/lib/paths"
import { siteConfig } from "@/site.config"

/**
 * "/" only exists to pick a language. It prefers the browser language once,
 * then remembers the choice made in the language switch.
 */
export default function RootRedirect() {
  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem("lang")
    } catch {
      /* ignore */
    }
    const browser = navigator.language?.toLowerCase() ?? ""
    const target = stored === "de" || stored === "en" ? stored : browser.startsWith("de") ? "de" : "en"
    window.location.replace(`${basePath}/${target}/`)
  }, [])

  return (
    <main className="redirect-screen">
      <div className="redirect-box">
        <Logo size={48} />
        <p>{siteConfig.name}</p>
        <span className="redirect-hint">Weiterleitung… / Redirecting…</span>
        <noscript>
          <a href={`${basePath}/de/`}>Deutsch</a> · <a href={`${basePath}/en/`}>English</a>
        </noscript>
      </div>
    </main>
  )
}
