import Link from "next/link"
import type { Lang } from "@/lib/i18n"
import { dict } from "@/lib/i18n"
import { formatNumber } from "@/lib/format"
import { languageColor } from "@/lib/langColor"
import type { Project } from "@/lib/types"
import { GitHubIcon } from "@/components/GitHubIcon"
import { ArrowRight, ForkIcon, RepoIcon, StarIcon } from "@/components/Icons"

export function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = dict[lang]
  const description = project.description || t.project.metaDescription

  return (
    <article className={project.featured ? "project-card is-featured" : "project-card"}>
      <div className="project-card-head">
        <Link href={`/${lang}/projects/${project.name}`} className="project-name">
          <RepoIcon size={15} />
          <span>{project.name}</span>
        </Link>
        <div className="project-badges">
          {project.demo && <span className="badge badge-demo">{t.demo.badge}</span>}
          {project.archived && <span className="badge">{t.labels.archived}</span>}
        </div>
      </div>

      <p className="project-desc">{description}</p>

      <div className="benefit">
        <span className="benefit-label">{t.labels.benefit}</span>
        <p>{project.benefit[lang]}</p>
      </div>

      <div className="card-foot">
        <div className="meta">
          {project.language && (
            <span className="lang">
              <span
                className="lang-dot"
                style={{ background: languageColor(project.language) }}
                aria-hidden="true"
              />
              {project.language}
            </span>
          )}
          <span title={t.labels.stars} aria-label={`${formatNumber(project.stars, lang)} ${t.labels.stars}`}>
            <StarIcon /> {formatNumber(project.stars, lang)}
          </span>
          <span title={t.labels.forks} aria-label={`${formatNumber(project.forks, lang)} ${t.labels.forks}`}>
            <ForkIcon /> {formatNumber(project.forks, lang)}
          </span>
        </div>
        <div className="card-actions">
          <Link
            className="text-link"
            href={`/${lang}/projects/${project.name}`}
            aria-label={`${project.name} – ${t.actions.details}`}
          >
            {t.actions.details} <ArrowRight size={13} />
          </Link>
          <a
            className="icon-link"
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} – GitHub`}
          >
            <GitHubIcon size={16} />
          </a>
        </div>
      </div>
    </article>
  )
}
