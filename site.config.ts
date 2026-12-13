/**
 * Central knobs. Change these (or use .env.local) and the whole site follows.
 */
const rawOrg = (process.env.NEXT_PUBLIC_GITHUB_ORG ?? "")
  .trim()
  .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
  .replace(/^@/, "")
  .replace(/\/+$/, "")

const isConfigured = rawOrg.length > 0

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim().replace(/\/+$/, "")

/**
 * Public URL of the deployed site (no trailing slash). Used for canonical
 * links, hreflang, Open Graph and the sitemap. Defaults to GitHub Pages.
 */
const siteUrl = (
  (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim() ||
  (isConfigured ? `https://${rawOrg.toLowerCase()}.github.io${basePath}` : `http://localhost:3000${basePath}`)
).replace(/\/+$/, "")

export const siteConfig = {
  /** GitHub org slug, e.g. "vercel". */
  org: isConfigured ? rawOrg : "vibe-collective",
  /** False while the placeholder demo org is active. */
  orgConfigured: isConfigured,
  /** Display name in the header / hero. */
  name: (process.env.NEXT_PUBLIC_SITE_NAME ?? "").trim() || "Vibe Collective",
  /** Absolute public URL incl. base path, e.g. "https://my-org.github.io". */
  url: siteUrl,
  /** Used on the about page. */
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim() || "hello@example.com",
  get githubUrl() {
    return isConfigured ? `https://github.com/${rawOrg}` : "https://github.com"
  },
  /**
   * Repos we never show (case-insensitive). ".github" holds the org profile;
   * "<org>.github.io" is this website itself.
   */
  excludedRepos: [".github", `${rawOrg}.github.io`] as string[],
  /** Hidden repos whose contributors still appear on the site (case-insensitive). */
  contributorRepos: [`${rawOrg}.github.io`] as string[],
  /** Max repos fetched from the API. */
  maxRepos: 100,
}

export type SiteConfig = typeof siteConfig
