import type { MetadataRoute } from "next"
import { langs } from "@/lib/i18n"
import { getOrgData } from "@/lib/github"
import { absoluteUrl } from "@/lib/seo"

export const dynamic = "force-static"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getOrgData()
  const now = new Date()

  const pages = ["", "/projects", "/contributors", "/about"].flatMap((path) =>
    langs.map((lang) => ({
      url: absoluteUrl(`/${lang}${path}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
  )

  const projects = data.projects.flatMap((project) =>
    langs.map((lang) => ({
      url: absoluteUrl(`/${lang}/projects/${project.name}`),
      lastModified: new Date(project.updatedAt),
      changeFrequency: "weekly" as const,
      priority: project.featured ? 0.8 : 0.5,
    })),
  )

  return [...pages, ...projects]
}
