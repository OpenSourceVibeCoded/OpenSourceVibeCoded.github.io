import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ContributorCard } from "@/components/ContributorCard"
import { GitHubIcon } from "@/components/GitHubIcon"
import { ArrowRight, SparkIcon } from "@/components/Icons"
import { ProjectCard } from "@/components/ProjectCard"
import { pageMeta } from "@/lib/seo"
import { isLang, langs, dict } from "@/lib/i18n"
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
  const title = `${siteConfig.name} — ${t.meta.title}`
  return { ...pageMeta(lang, "", title, t.meta.description), title: { absolute: title } }
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  const t = dict[lang]
  const data = await getOrgData()
  const stats = getStats(data)
  const featured = data.projects.filter((project) => project.featured).slice(0, 3)
  const topContributors = data.contributors.slice(0, 6)

  const statItems = [
    { value: stats.repos, label: t.stats.repos },
    { value: stats.stars, label: t.stats.stars },
    { value: stats.contributors, label: t.stats.contributors },
    { value: stats.languages, label: t.stats.languages },
  ]

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">
            <span className="pulse" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>

          <h1 className="hero-title">
            {t.hero.titleA}
            <br />
            <span className="gradient-text">{t.hero.titleB}</span>
          </h1>

          <p className="lede">{t.hero.lede}</p>

          <div className="cta-row">
            <a className="btn btn-primary" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">
              <GitHubIcon size={18} />
              {t.hero.ctaGithub}
            </a>
            <Link className="btn btn-soft" href={`/${lang}/projects`}>
              {t.hero.ctaProjects}
              <ArrowRight />
            </Link>
          </div>

          <p className="hero-note">
            <SparkIcon /> {t.hero.note}
          </p>

          <dl className="stats-row">
            {statItems.map((item) => (
              <div className="stat" key={item.label}>
                <dt>{item.label}</dt>
                <dd>{formatNumber(item.value, lang)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.featured.eyebrow}</p>
              <h2>{t.featured.title}</h2>
              <p className="section-desc">{t.featured.desc}</p>
            </div>
            <Link className="btn btn-soft btn-sm section-head-action" href={`/${lang}/projects`}>
              {t.featured.cta}
              <ArrowRight />
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="grid-cards">
              {featured.map((project) => (
                <ProjectCard key={project.id} project={project} lang={lang} />
              ))}
            </div>
          ) : (
            <div className="empty-state">{t.featured.empty}</div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.pillars.eyebrow}</p>
              <h2>{t.pillars.title}</h2>
              <p className="section-desc">{t.pillars.desc}</p>
            </div>
          </div>

          <div className="pillars">
            {[
              { title: t.pillars.p1Title, text: t.pillars.p1Text },
              { title: t.pillars.p2Title, text: t.pillars.p2Text },
              { title: t.pillars.p3Title, text: t.pillars.p3Text },
            ].map((pillar, index) => (
              <article className="pillar" key={pillar.title}>
                <span className="pillar-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">{t.contributors.eyebrow}</p>
              <h2>{t.contributors.title}</h2>
              <p className="section-desc">{t.contributors.desc}</p>
            </div>
            <Link
              className="btn btn-soft btn-sm section-head-action"
              href={`/${lang}/contributors`}
            >
              {t.contributors.cta}
              <ArrowRight />
            </Link>
          </div>

          {topContributors.length > 0 ? (
            <div className="contributor-strip">
              {topContributors.map((person, index) => (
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
              <p className="eyebrow">{t.about.eyebrow}</p>
              <h2>{t.about.joinTitle}</h2>
              <p>{t.about.joinText}</p>
            </div>
            <a className="btn btn-primary" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">
              <GitHubIcon size={18} />
              {t.about.joinCta}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
