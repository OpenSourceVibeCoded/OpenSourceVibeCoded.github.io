import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { RepoBrowser } from "@/components/RepoBrowser"
import { dict, isLang, langs } from "@/lib/i18n"
import { getOrgData } from "@/lib/github"

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = dict[lang]
  return { title: t.nav.projects, description: t.projects.desc }
}

export default async function ProjectsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  const t = dict[lang]
  const data = await getOrgData()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.projects.eyebrow}</p>
          <h1>{t.projects.title}</h1>
          <p className="lede">{t.projects.desc}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <RepoBrowser projects={data.projects} lang={lang} />
        </div>
      </section>
    </>
  )
}
