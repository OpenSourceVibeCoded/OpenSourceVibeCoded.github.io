export type Localized = {
  de: string
  en: string
}

export type Project = {
  id: string
  name: string
  /** Short what-it-is line, straight from GitHub. */
  description: string
  /** Why it exists / who profits. Editable in content/projects.ts. */
  benefit: Localized
  url: string
  homepage: string | null
  stars: number
  forks: number
  openIssues: number
  language: string | null
  topics: string[]
  updatedAt: string
  archived: boolean
  license: string | null
  /** Markdown, null when unavailable. */
  readme: string | null
  /** True when shown from the built-in sample data. */
  demo: boolean
  featured: boolean
}

export type Contributor = {
  login: string
  avatarUrl: string | null
  contributions: number
  repos: string[]
  url: string
  demo: boolean
}

export type OrgData = {
  projects: Project[]
  contributors: Contributor[]
  source: "github" | "demo"
  /** Why demo data is shown: no org configured, org has no public repos yet, or the API failed. */
  demoReason?: "unconfigured" | "empty" | "error"
  org: string
  name: string
  fetchedAt: string
}

export type OrgStats = {
  repos: number
  stars: number
  forks: number
  contributors: number
  languages: number
  contributions: number
}
