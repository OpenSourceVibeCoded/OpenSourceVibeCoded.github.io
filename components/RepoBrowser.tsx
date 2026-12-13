"use client"

import { useMemo, useState } from "react"
import { ProjectCard } from "@/components/ProjectCard"
import { SearchIcon } from "@/components/Icons"
import { dict, type Lang } from "@/lib/i18n"
import type { Project } from "@/lib/types"

export function RepoBrowser({ projects, lang }: { projects: Project[]; lang: Lang }) {
  const t = dict[lang]
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState<string | null>(null)

  const languages = useMemo(() => {
    const counts = new Map<string, number>()
    for (const project of projects) {
      if (!project.language) continue
      counts.set(project.language, (counts.get(project.language) ?? 0) + 1)
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [projects])

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return projects.filter((project) => {
      if (language && project.language !== language) return false
      if (!needle) return true
      const haystack = [
        project.name,
        project.description,
        project.benefit.de,
        project.benefit.en,
        ...project.topics,
      ]
      return haystack.some((value) => value.toLowerCase().includes(needle))
    })
  }, [projects, query, language])

  return (
    <div className="browser">
      <div className="browser-controls">
        <label className="search-wrap">
          <SearchIcon />
          <input
            type="search"
            className="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.projects.search}
            aria-label={t.projects.search}
          />
        </label>

        <div className="chip-row" role="group" aria-label={t.labels.language}>
          <button
            type="button"
            className={language === null ? "chip is-active" : "chip"}
            onClick={() => setLanguage(null)}
            aria-pressed={language === null}
          >
            {t.projects.allLanguages}
            <span className="chip-count">{projects.length}</span>
          </button>
          {languages.map(([name, count]) => (
            <button
              key={name}
              type="button"
              className={language === name ? "chip is-active" : "chip"}
              onClick={() => setLanguage(language === name ? null : name)}
              aria-pressed={language === name}
            >
              {name}
              <span className="chip-count">{count}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="result-note">
        <strong>{filtered.length}</strong>{" "}
        {filtered.length === 1 ? t.projects.countOne : t.projects.count}
      </p>

      {filtered.length > 0 ? (
        <div className="grid-cards">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} lang={lang} />
          ))}
        </div>
      ) : (
        <div className="empty-state">{t.projects.empty}</div>
      )}
    </div>
  )
}
