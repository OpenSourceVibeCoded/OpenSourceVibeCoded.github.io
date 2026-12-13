import type { Metadata } from "next"
import { langs, localeOf, type Lang } from "@/lib/i18n"
import { siteConfig } from "@/site.config"

/** The static export uses trailing slashes, so canonical URLs should too. */
const trailingSlash = Boolean(process.env.STATIC_EXPORT)

/** Absolute URL for a route like "/de/projects" (base path included via siteConfig.url). */
export function absoluteUrl(path: string) {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "")
  return `${siteConfig.url}${clean}${trailingSlash ? "/" : ""}`
}

/**
 * Canonical + hreflang + Open Graph basics for a page that exists in every language.
 * `path` is the route without the language prefix, e.g. "" or "/projects".
 */
export function pageMeta(lang: Lang, path: string, title: string, description: string): Metadata {
  const languages: Record<string, string> = {}
  for (const option of langs) languages[localeOf(option)] = absoluteUrl(`/${option}${path}`)
  languages["x-default"] = absoluteUrl(`/en${path}`)

  return {
    title,
    description,
    alternates: {
      canonical: absoluteUrl(`/${lang}${path}`),
      languages,
    },
    openGraph: {
      title,
      description,
      url: absoluteUrl(`/${lang}${path}`),
      siteName: siteConfig.name,
      locale: localeOf(lang).replace("-", "_"),
      type: "website",
    },
    twitter: { card: "summary", title, description },
  }
}
