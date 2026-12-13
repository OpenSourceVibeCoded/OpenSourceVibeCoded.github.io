import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { Avatar } from "@/components/Avatar"
import { CopyButton } from "@/components/CopyButton"
import { GitHubIcon } from "@/components/GitHubIcon"
import { ArrowRight, ForkIcon, IssueIcon, StarIcon } from "@/components/Icons"
import { pageMeta } from "@/lib/seo"
import { dict, isLang, langs } from "@/lib/i18n"
import { formatDate, formatNumber } from "@/lib/format"
import { languageColor } from "@/lib/langColor"
import { readmeUrlTransform } from "@/lib/readme"
import { getOrgData, getProject } from "@/lib/github"
import type { Lang } from "@/lib/i18n"

export const dynamicParams = false

const EMPTY_PLACEHOLDER = "_"

export async function generateStaticParams() {
  const data = await getOrgData()
  // Static export refuses an empty list, so an org without projects gets one
  // placeholder route that simply renders the 404 page.
  const names = data.projects.length > 0 ? data.projects.map((project) => project.name) : [EMPTY_PLACEHOLDER]
  return langs.flatMap((lang) => names.map((name) => ({ lang, name })))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; name: string }>
}): Promise<Metadata> {
  const { lang, name } = await params
  if (!isLang(lang)) return {}
  const project = await getProject(name)
  if (!project) return { title: dict[lang].project.notFound }
  return pageMeta(
    lang,
    `/projects/${project.name}`,
    project.name,
    project.benefit[lang] || project.description,
  )
}

function MetaItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="meta-item">
      <span className="meta-label">{label}</span>
      {children}
    </span>
  )
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ lang: string; name: string }>
}) {
  const { lang: rawLang, name } = await params
  if (!isLang(rawLang)) notFound()
  const lang: Lang = rawLang
  const t = dict[lang]

  const project = await getProject(name)
  if (!project) notFound()

  const data = await getOrgData()
  const repoContributors = data.contributors
    .filter((person) => person.repos.includes(project.name))
    .slice(0, 12)

  const cloneCommand = `git clone ${project.url}.git`

  return (
    <>
      <section className="page-hero page-hero-project">
        <div className="container">
          <Link href={`/${lang}/projects`} className="back-link">
            <span aria-hidden="true">←</span> {t.actions.back}
          </Link>

          <div className="project-title-row">
            <div>
              <h1 className="repo-title">{project.name}</h1>
              <p className="lede">{project.description || t.project.metaDescription}</p>
            </div>

            <div className="project-actions">
              <a className="btn btn-primary" href={project.url} target="_blank" rel="noreferrer">
                <GitHubIcon size={17} />
                {t.actions.viewRepo}
              </a>
              {project.homepage && (
                <a className="btn btn-soft" href={project.homepage} target="_blank" rel="noreferrer">
                  {t.actions.viewDemo}
                  <ArrowRight />
                </a>
              )}
            </div>
          </div>

          <div className="meta-row">
            {project.language && (
              <span className="meta-item">
                <span
                  className="lang-dot"
                  style={{ background: languageColor(project.language) }}
                  aria-hidden="true"
                />
                {project.language}
              </span>
            )}
            <span className="meta-item" title={t.labels.stars} aria-label={`${formatNumber(project.stars, lang)} ${t.labels.stars}`}>
              <StarIcon /> {formatNumber(project.stars, lang)}
            </span>
            <span className="meta-item" title={t.labels.forks} aria-label={`${formatNumber(project.forks, lang)} ${t.labels.forks}`}>
              <ForkIcon /> {formatNumber(project.forks, lang)}
            </span>
            <span className="meta-item" title={t.labels.issues} aria-label={`${formatNumber(project.openIssues, lang)} ${t.labels.issues}`}>
              <IssueIcon /> {formatNumber(project.openIssues, lang)}
            </span>
            <MetaItem label={t.labels.updated}>{formatDate(project.updatedAt, lang)}</MetaItem>
            {project.license && <MetaItem label={t.labels.license}>{project.license}</MetaItem>}
            {project.archived && <span className="badge">{t.labels.archived}</span>}
            {project.demo && <span className="badge badge-demo">{t.demo.badge}</span>}
          </div>

          {project.archived && <p className="inline-hint">{t.project.archivedHint}</p>}
        </div>
      </section>

      <section className="section section-tight">
        <div className="container detail-grid">
          <div className="detail-main">
            <div className="benefit-panel">
              <span className="benefit-label">{t.project.benefitTitle}</span>
              <p>{project.benefit[lang]}</p>
              <span className="benefit-hint">{t.project.benefitDesc}</span>
            </div>

            {project.demo && <p className="inline-hint">{t.project.demoHint}</p>}

            {project.topics.length > 0 && (
              <div className="chips" aria-label={t.labels.topics}>
                {project.topics.map((topic) => (
                  <span className="tag" key={topic}>
                    {topic}
                  </span>
                ))}
              </div>
            )}

            <div className="panel readme-panel">
              <h2>{t.project.readmeTitle}</h2>
              {project.readme ? (
                <div className="prose">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    urlTransform={readmeUrlTransform(project.url)}
                    components={{
                      a: ({ node: _node, href, ...props }) =>
                        href?.startsWith("#") ? (
                          <a href={href} {...props} />
                        ) : (
                          <a href={href} {...props} target="_blank" rel="noreferrer" />
                        ),
                      img: ({ node: _node, alt, ...props }) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img alt={alt ?? ""} loading="lazy" referrerPolicy="no-referrer" {...props} />
                      ),
                    }}
                  >
                    {project.readme}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="muted">{t.project.noReadme}</p>
              )}
            </div>
          </div>

          <aside className="detail-side">
            <div className="panel panel-compact">
              <h3>{t.project.clone}</h3>
              <div className="clone-row">
                <code>{cloneCommand}</code>
              </div>
              <CopyButton
                value={cloneCommand}
                label={t.actions.copy}
                copiedLabel={t.actions.copied}
              />
            </div>

            <div className="panel panel-compact">
              <h3>{t.project.contributorsTitle}</h3>
              {repoContributors.length > 0 ? (
                <ul className="mini-contributors">
                  {repoContributors.map((person) => (
                    <li key={person.login}>
                      <a href={person.url} target="_blank" rel="noreferrer">
                        <Avatar login={person.login} src={person.avatarUrl} size={30} />
                        <span>{person.login}</span>
                        <small>{formatNumber(person.contributions, lang)}</small>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">{t.contributors.empty}</p>
              )}
              <Link className="text-link" href={`/${lang}/contributors`}>
                {t.contributors.cta} <ArrowRight />
              </Link>
            </div>

            <a className="panel panel-compact side-link" href={project.url} target="_blank" rel="noreferrer">
              <GitHubIcon size={18} />
              <span>{t.footer.source}</span>
              <ArrowRight />
            </a>
          </aside>
        </div>
      </section>
    </>
  )
}
