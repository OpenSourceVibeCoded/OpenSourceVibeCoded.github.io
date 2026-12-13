/**
 * Central knobs. Change these (or use .env.local) and the whole site follows.
 */
const rawOrg = (process.env.NEXT_PUBLIC_GITHUB_ORG ?? "")
  .trim()
  .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
  .replace(/^@/, "")
  .replace(/\/+$/, "")

const isConfigured = rawOrg.length > 0

export const siteConfig = {
  /** GitHub org slug, e.g. "vercel". */
  org: isConfigured ? rawOrg : "vibe-collective",
  /** False while the placeholder demo org is active. */
  orgConfigured: isConfigured,
  /** Display name in the header / hero. */
  name: (process.env.NEXT_PUBLIC_SITE_NAME ?? "").trim() || "Vibe Collective",
  /** Used on the about page. */
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim() || "hello@example.com",
  get githubUrl() {
    return isConfigured ? `https://github.com/${rawOrg}` : "https://github.com"
  },
  /** Repos we never show (private stuff, forks, bots…). */
  excludedRepos: [] as string[],
  /** Max repos fetched from the API. */
  maxRepos: 100,
}

export type SiteConfig = typeof siteConfig
