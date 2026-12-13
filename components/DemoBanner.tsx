import { dict, type Lang } from "@/lib/i18n"
import type { OrgData } from "@/lib/types"

export function DemoBanner({ lang, source }: { lang: Lang; source: OrgData["source"] }) {
  if (source !== "demo") return null
  const t = dict[lang]

  return (
    <div className="demo-banner" role="status">
      <div className="container demo-banner-inner">
        <span className="badge badge-demo">{t.demo.badge}</span>
        <p>
          <strong>{t.demo.bannerTitle}:</strong> {t.demo.banner}
        </p>
      </div>
    </div>
  )
}
