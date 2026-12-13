import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ContributorCard } from "@/components/ContributorCard"
import { GitHubIcon } from "@/components/GitHubIcon"
import { pageMeta } from "@/lib/seo"
import { dict, isLang, langs } from "@/lib/i18n"
import { formatNumber } from "@/lib/format"
import { getOrgData, getStats } from "@/lib/github"
import { siteConfig } from "@/site.config"

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = dict[lang]
  return pageMeta(lang, "/contributors", t.nav.contributors, t.contributorsPage.desc)
}

export default async function ContributorsPage({
  params,
}: {
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  const t = dict[lang]
  const data = await getOrgData()
  const stats = getStats(data)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.contributorsPage.eyebrow}</p>
          <h1>{t.contributorsPage.title}</h1>
          <p className="lede">{t.contributorsPage.desc}</p>

          <div className="mini-stats">
            <div>
              <strong>{formatNumber(stats.contributors, lang)}</strong>
              <span>{t.stats.contributors}</span>
            </div>
            <div>
              <strong>{formatNumber(stats.contributions, lang)}</strong>
              <span>{t.contributorsPage.total}</span>
            </div>
            <div>
              <strong>{formatNumber(stats.repos, lang)}</strong>
              <span>{t.stats.repos}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          {data.contributors.length > 0 ? (
            <div className="contributors-grid">
              {data.contributors.map((person, index) => (
                <ContributorCard key={person.login} person={person} lang={lang} rank={index + 1} />
              ))}
            </div>
          ) : (
            <div className="empty-state">{t.contributors.empty}</div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <p className="eyebrow">{t.contributorsPage.eyebrow}</p>
              <h2>{t.contributorsPage.ctaTitle}</h2>
              <p>{t.contributorsPage.ctaText}</p>
            </div>
            <a className="btn btn-primary" href={`${siteConfig.githubUrl}?tab=repositories`} target="_blank" rel="noreferrer">
              <GitHubIcon size={18} />
              {t.contributorsPage.ctaButton}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
