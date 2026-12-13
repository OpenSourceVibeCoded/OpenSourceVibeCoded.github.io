import type { Localized } from "@/lib/types"

export type ProjectOverride = {
  /** The "why it exists" line. Written by a human, shown on cards and detail pages. */
  benefit?: Localized
  /** Pin this project to the landing page. */
  featured?: boolean
  /** Hide a repo from the site without deleting anything on GitHub. */
  hidden?: boolean
  /** Override the homepage link from GitHub. */
  homepage?: string
}

/**
 * Per-repo content, keyed by repo name (not full name).
 * Anything not listed here falls back to the GitHub description.
 *
 * Example:
 * "my-tool": {
 *   benefit: {
 *     de: "Was es im Alltag leichter macht – in einem Satz.",
 *     en: "What it makes easier in daily work – in one sentence.",
 *   },
 *   featured: true,
 * },
 */
export const projectOverrides: Record<string, ProjectOverride> = {}
