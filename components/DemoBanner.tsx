import { dict, type Lang } from "@/lib/i18n"
import type { OrgData } from "@/lib/types"

export function DemoBanner({
  lang,
  source,
  reason = "unconfigured",
}: {
  lang: Lang
  source: OrgData["source"]
  reason?: OrgData["demoReason"]
}) {
  if (source !== "demo") return null
  const t = dict[lang].demo

  const [title, text] =
    reason === "empty"
      ? [t.emptyTitle, t.empty]
      : reason === "error"
        ? [t.errorTitle, t.error]
        : [t.bannerTitle, t.banner]

  return (
    <div className="demo-banner" role="status">
      <div className="container demo-banner-inner">
        <span className="badge badge-demo">{t.badge}</span>
        <p>
          <strong>{title}:</strong> {text}
        </p>
      </div>
    </div>
  )
}
