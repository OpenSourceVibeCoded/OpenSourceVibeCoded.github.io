import Link from "next/link"
import { GitHubIcon } from "@/components/GitHubIcon"
import { dict, type Lang } from "@/lib/i18n"
import { siteConfig } from "@/site.config"

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang]
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="footer-name">{siteConfig.name}</span>
          <p>{t.footer.tagline}</p>
        </div>

        <div className="footer-col">
          <span className="footer-heading">{t.footer.links}</span>
          <Link href={`/${lang}`}>{t.nav.start}</Link>
          <Link href={`/${lang}/projects`}>{t.nav.projects}</Link>
          <Link href={`/${lang}/contributors`}>{t.nav.contributors}</Link>
          <Link href={`/${lang}/about`}>{t.nav.about}</Link>
        </div>

        <div className="footer-col">
          <span className="footer-heading">{t.footer.elsewhere}</span>
          <a href={siteConfig.githubUrl} target="_blank" rel="noreferrer">
            <GitHubIcon size={14} /> {t.actions.github}
          </a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} {siteConfig.name}
        </span>
        <span>{t.footer.noTracking}</span>
        <span>{t.footer.built}</span>
      </div>
    </footer>
  )
}
