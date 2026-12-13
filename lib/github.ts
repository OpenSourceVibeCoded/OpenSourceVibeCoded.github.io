import { cache } from "react"
import { siteConfig } from "@/site.config"
import { demoContributors, demoProjects } from "@/content/demo"
import { projectOverrides } from "@/content/projects"
import type { Contributor, OrgData, OrgStats, Project } from "@/lib/types"

const API = "https://api.github.com"
const REVALIDATE_SECONDS = 1800

type GitHubRepo = {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  open_issues_count: number
  language: string | null
  topics?: string[]
  pushed_at: string | null
  updated_at: string
  archived: boolean
  fork: boolean
  private: boolean
  license: { spdx_id: string | null } | null
}

type GitHubContributor = {
  login: string
  avatar_url: string
  contributions: number
  html_url: string
  type: string
}

function apiHeaders(accept?: string): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: accept ?? "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "open-source-org-site",
  }
  const token = process.env.GITHUB_TOKEN?.trim()
  if (token) headers.Authorization = `Bearer ${token}`
  return headers
}

async function gh<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: apiHeaders(),
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(9000),
  })
  if (!res.ok) throw new Error(`GitHub ${res.status} ${res.statusText} for ${path}`)
  return (await res.json()) as T
}

function normalizeHomepage(url: string | null | undefined): string | null {
  const value = url?.trim()
  if (!value) return null
  return /^https?:\/\//i.test(value) ? value : `https://${value}`
}

function toProject(repo: GitHubRepo): Project {
  const override = projectOverrides[repo.name] ?? {}
  const description = repo.description?.trim() || ""
  const fallbackBenefit = {
    de: description || "Noch keine Beschreibung – schau ins Repository.",
    en: description || "No description yet – have a look at the repo.",
  }
  return {
    id: String(repo.id),
    name: repo.name,
    description,
    benefit: override.benefit ?? fallbackBenefit,
    url: repo.html_url,
    homepage: normalizeHomepage(override.homepage ?? repo.homepage),
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    openIssues: repo.open_issues_count,
    language: repo.language,
    topics: repo.topics ?? [],
    updatedAt: repo.pushed_at ?? repo.updated_at,
    archived: repo.archived,
    license: repo.license?.spdx_id ?? null,
    readme: null,
    demo: false,
    featured: override.featured ?? false,
  }
}

function withFeatured(projects: Project[]): Project[] {
  const sorted = [...projects].sort((a, b) => b.stars - a.stars)
  const pinned = sorted.filter((p) => p.featured)
  const picks = new Set((pinned.length > 0 ? pinned : sorted).slice(0, 3).map((p) => p.name))
  return sorted.map((p) => ({ ...p, featured: picks.has(p.name) }))
}

async function fetchContributors(org: string, repoNames: string[]): Promise<Contributor[]> {
  const results = await Promise.allSettled(
    repoNames.map((name) =>
      gh<GitHubContributor[]>(
        `/repos/${encodeURIComponent(org)}/${encodeURIComponent(name)}/contributors?per_page=100`,
      ),
    ),
  )

  const byLogin = new Map<string, Contributor>()

  results.forEach((result, index) => {
    if (result.status !== "fulfilled") return
    const repoName = repoNames[index]
    for (const person of result.value) {
      if (!person.login || person.type === "Bot" || person.login.endsWith("[bot]")) continue
      const existing = byLogin.get(person.login)
      if (existing) {
        existing.contributions += person.contributions
        if (repoName && !existing.repos.includes(repoName)) existing.repos.push(repoName)
      } else {
        byLogin.set(person.login, {
          login: person.login,
          avatarUrl: person.avatar_url,
          contributions: person.contributions,
          repos: repoName ? [repoName] : [],
          url: person.html_url,
          demo: false,
        })
      }
    }
  })

  return [...byLogin.values()].sort((a, b) => b.contributions - a.contributions)
}

function demoData(demoReason: NonNullable<OrgData["demoReason"]>): OrgData {
  return {
    demoReason,
    projects: withFeatured(demoProjects),
    contributors: demoContributors,
    source: "demo",
    org: siteConfig.org,
    name: siteConfig.name,
    fetchedAt: new Date().toISOString(),
  }
}

/**
 * One source of truth for the whole site.
 * Falls back to the built-in sample data whenever the org is not configured
 * or the GitHub API is unreachable / rate limited.
 */
export const getOrgData = cache(async (): Promise<OrgData> => {
  if (!siteConfig.orgConfigured) return demoData("unconfigured")

  try {
    const repos = await gh<GitHubRepo[]>(
      `/orgs/${encodeURIComponent(siteConfig.org)}/repos?per_page=${siteConfig.maxRepos}&type=public`,
    )

    const visible = repos
      .filter(
        (repo) =>
          !repo.fork &&
          !repo.private &&
          !siteConfig.excludedRepos.some((name) => name.toLowerCase() === repo.name.toLowerCase()) &&
          !projectOverrides[repo.name]?.hidden,
      )
      .map(toProject)

    // A configured org always shows its real numbers – even when that is zero.
    const projects = withFeatured(visible)
    // People who work on this website count as contributors too,
    // even though the website repo itself is not listed as a project.
    const contributorRepos = [
      ...projects.map((project) => project.name),
      ...repos
        .filter((repo) => !repo.fork && !repo.private)
        .map((repo) => repo.name)
        .filter((name) => siteConfig.contributorRepos.some((extra) => extra.toLowerCase() === name.toLowerCase())),
    ]
    const contributors = await fetchContributors(siteConfig.org, contributorRepos)

    return {
      projects,
      contributors,
      source: "github",
      org: siteConfig.org,
      name: siteConfig.name,
      fetchedAt: new Date().toISOString(),
    }
  } catch (error) {
    const message = `[github] could not load org "${siteConfig.org}": ${
      error instanceof Error ? error.message : String(error)
    }`
    // In CI, fail the build so the last good deploy (with real stats) stays online
    // instead of publishing made-up sample numbers.
    if (process.env.CI) throw new Error(message)
    console.warn(`${message} – using demo data for local development.`)
    return demoData("error")
  }
})

async function fetchReadme(repoName: string): Promise<string | null> {
  try {
    const res = await fetch(
      `${API}/repos/${encodeURIComponent(siteConfig.org)}/${encodeURIComponent(repoName)}/readme`,
      {
        headers: apiHeaders("application/vnd.github.raw"),
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(9000),
      },
    )
    if (!res.ok) return null
    return await res.text()
  } catch {
    return null
  }
}

export async function getProject(name: string): Promise<Project | null> {
  const safeName = decodeURIComponent(name)
  const data = await getOrgData()
  const project = data.projects.find(
    (item) => item.name.toLowerCase() === safeName.toLowerCase(),
  )
  if (!project) return null
  if (project.demo || project.readme) return project
  const readme = await fetchReadme(project.name)
  return { ...project, readme }
}

export function getStats(data: OrgData): OrgStats {
  const languages = new Set(
    data.projects.map((project) => project.language).filter((value): value is string => Boolean(value)),
  )
  return {
    repos: data.projects.length,
    stars: data.projects.reduce((sum, project) => sum + project.stars, 0),
    forks: data.projects.reduce((sum, project) => sum + project.forks, 0),
    contributors: data.contributors.length,
    languages: languages.size,
    contributions: data.contributors.reduce((sum, person) => sum + person.contributions, 0),
  }
}
