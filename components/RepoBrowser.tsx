"use client"

import { useEffect, useMemo, useState } from "react"
import { ProjectCard } from "@/components/ProjectCard"
import { SearchIcon } from "@/components/Icons"
import { dict, localeOf, type Lang } from "@/lib/i18n"
import type { Project } from "@/lib/types"

type Sort = "stars" | "updated" | "name"
const sorts: Sort[] = ["stars", "updated", "name"]

function isSort(value: string | null): value is Sort {
  return value !== null && (sorts as string[]).includes(value)
}

export function RepoBrowser({ projects, lang }: { projects: Project[]; lang: Lang }) {
  const t = dict[lang]
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState<string | null>(null)
  const [sort, setSort] = useState<Sort>("stars")
  const [ready, setReady] = useState(false)

  // Restore filters from the URL once (shareable links like ?q=cli&lang=Rust&sort=updated).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setQuery(params.get("q") ?? "")
    const langParam = params.get("lang")
    if (langParam && projects.some((project) => project.language === langParam)) setLanguage(langParam)
    const sortParam = params.get("sort")
    if (isSort(sortParam)) setSort(sortParam)
    setReady(true)
  }, [projects])

  // Keep the URL in sync without adding history entries.
  useEffect(() => {
    if (!ready) return
    const params = new URLSearchParams()
    if (query.trim()) params.set("q", query.trim())
    if (language) params.set("lang", language)
    if (sort !== "stars") params.set("sort", sort)
    const search = params.toString()
    const next = `${window.location.pathname}${search ? `?${search}` : ""}`
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(window.history.state, "", next)
    }
  }, [query, language, sort, ready])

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
    const matches = projects.filter((project) => {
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

    const collator = new Intl.Collator(localeOf(lang), { sensitivity: "base" })
    return matches.sort((a, b) => {
      if (sort === "updated") return Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
      if (sort === "name") return collator.compare(a.name, b.name)
      return b.stars - a.stars || collator.compare(a.name, b.name)
    })
  }, [projects, query, language, sort, lang])

  const sortLabels: Record<Sort, string> = {
    stars: t.projects.sortStars,
    updated: t.projects.sortUpdated,
    name: t.projects.sortName,
  }

  const filtersActive = query.trim() !== "" || language !== null

  function reset() {
    setQuery("")
    setLanguage(null)
  }

  return (
    <div className="browser">
      <div className="browser-controls">
        <div className="browser-top">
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

          <label className="sort-wrap">
            <span className="sort-label">{t.projects.sortLabel}</span>
            <select
              className="sort-select"
              value={sort}
              onChange={(event) => {
                const value = event.target.value
                if (isSort(value)) setSort(value)
              }}
            >
              {sorts.map((option) => (
                <option key={option} value={option}>
                  {sortLabels[option]}
                </option>
              ))}
            </select>
          </label>
        </div>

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

      <p className="result-note" aria-live="polite">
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
        <div className="empty-state">
          <p>{t.projects.empty}</p>
          {filtersActive && (
            <button type="button" className="btn btn-soft btn-sm" onClick={reset}>
              {t.projects.reset}
            </button>
          )}
        </div>
      )}
    </div>
  )
}
