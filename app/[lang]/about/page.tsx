import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { GitHubIcon } from "@/components/GitHubIcon"
import { Logo } from "@/components/Logo"
import { SparkIcon } from "@/components/Icons"
import { pageMeta } from "@/lib/seo"
import { dict, isLang, langs } from "@/lib/i18n"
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
  return pageMeta(lang, "/about", t.nav.about, t.about.p1)
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  const t = dict[lang]
  const stack = t.about.stack.split(" · ")

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h1>{t.about.title}</h1>
          <div className="about-intro">
            <p className="lede">{t.about.p1}</p>
            <p className="lede">{t.about.p2}</p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container about-grid">
          <div className="panel">
            <h2>{t.about.valuesTitle}</h2>
            <ul className="check-list">
              <li>{t.about.v1}</li>
              <li>{t.about.v2}</li>
              <li>{t.about.v3}</li>
            </ul>
          </div>

          <div className="panel">
            <h2>{t.about.stackTitle}</h2>
            <div className="chips">
              {stack.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <div>
              <p className="eyebrow">
                <SparkIcon /> {t.about.joinTitle}
              </p>
              <h2>
                {siteConfig.name}
                <span className="muted"> · {t.hero.eyebrow}</span>
              </h2>
              <p>{t.about.joinText}</p>
              <p className="email-line">
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </div>

            <div className="cta-band-actions">
              <a className="btn btn-primary" href={siteConfig.githubUrl} target="_blank" rel="noreferrer">
                <GitHubIcon size={18} />
                {t.about.joinCta}
              </a>
              <a className="btn btn-soft" href={`mailto:${siteConfig.email}`}>
                {t.actions.join}
              </a>
            </div>
          </div>

          <div className="signature">
            <Logo size={28} />
            <span>{t.footer.tagline}</span>
          </div>
        </div>
      </section>
    </>
  )
}
