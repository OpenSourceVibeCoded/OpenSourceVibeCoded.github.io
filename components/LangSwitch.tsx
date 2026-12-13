"use client"

import { usePathname, useRouter } from "next/navigation"
import { langs, type Lang } from "@/lib/i18n"
import { stripBasePath } from "@/lib/paths"

export function LangSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname() ?? "/"
  const router = useRouter()
  const tail = stripBasePath(pathname).replace(/^\/(de|en)(?=\/|$)/, "")

  function change(next: Lang) {
    if (next === lang) return
    try {
      localStorage.setItem("lang", next)
    } catch {
      /* private mode, whatever */
    }
    router.push(`/${next}${tail}`)
  }

  return (
    <div className="lang-switch" role="group" aria-label="Sprache / Language">
      {langs.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => change(option)}
          className={option === lang ? "is-active" : undefined}
          aria-pressed={option === lang}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
