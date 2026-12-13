import Link from "next/link"
import { GitHubIcon } from "@/components/GitHubIcon"
import { Logo } from "@/components/Logo"
import { LangSwitch } from "@/components/LangSwitch"
import { Nav } from "@/components/Nav"
import { dict, type Lang } from "@/lib/i18n"
import { siteConfig } from "@/site.config"

export function Header({ lang }: { lang: Lang }) {
  const t = dict[lang]

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={`/${lang}`} className="brand">
          <Logo />
          <span className="brand-text">
            <span className="brand-name">{siteConfig.name}</span>
            <span className="brand-sub">open&nbsp;source</span>
          </span>
        </Link>

        <Nav lang={lang} />

        <div className="header-actions">
          <LangSwitch lang={lang} />
          <a
            className="btn btn-github btn-sm"
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon size={16} />
            <span>{t.actions.github}</span>
          </a>
        </div>
      </div>
    </header>
  )
}
