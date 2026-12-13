import type { ReactNode } from "react"
import { notFound } from "next/navigation"
import { DemoBanner } from "@/components/DemoBanner"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { HtmlLang } from "@/components/HtmlLang"
import { isLang } from "@/lib/i18n"
import { getOrgData } from "@/lib/github"

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!isLang(lang)) notFound()

  const data = await getOrgData()

  return (
    <>
      <HtmlLang lang={lang} />
      <div className="page-glow" aria-hidden="true">
        <span className="glow glow-a" />
        <span className="glow glow-b" />
        <span className="glow glow-c" />
      </div>

      <DemoBanner lang={lang} source={data.source} reason={data.demoReason} />
      <Header lang={lang} />
      <main className="site-main">{children}</main>
      <Footer lang={lang} />
    </>
  )
}
