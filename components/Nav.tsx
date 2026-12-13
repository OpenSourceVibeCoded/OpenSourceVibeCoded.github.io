"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { dict, type Lang } from "@/lib/i18n"
import { stripBasePath } from "@/lib/paths"

const items = [
  { key: "start", path: "" },
  { key: "projects", path: "/projects" },
  { key: "contributors", path: "/contributors" },
  { key: "about", path: "/about" },
] as const

export function Nav({ lang }: { lang: Lang }) {
  const t = dict[lang]
  const current = stripBasePath(usePathname() ?? "/")
  const base = `/${lang}`

  return (
    <nav className="nav" aria-label={lang === "de" ? "Hauptnavigation" : "Main navigation"}>
      {items.map((item) => {
        const href = item.path ? `${base}${item.path}` : base
        const active = item.path
          ? current === href || current.startsWith(`${href}/`)
          : current === base || current === `${base}/`
        return (
          <Link
            key={item.key}
            href={href}
            className={active ? "nav-link is-active" : "nav-link"}
            aria-current={active ? "page" : undefined}
          >
            {t.nav[item.key]}
          </Link>
        )
      })}
    </nav>
  )
}
