import { Avatar } from "@/components/Avatar"
import { ArrowRight } from "@/components/Icons"
import { dict, type Lang } from "@/lib/i18n"
import { formatNumber } from "@/lib/format"
import type { Contributor } from "@/lib/types"

export function ContributorCard({
  person,
  lang,
  rank,
}: {
  person: Contributor
  lang: Lang
  rank?: number
}) {
  const t = dict[lang]

  return (
    <a
      className="contributor-card"
      href={person.url}
      target="_blank"
      rel="noreferrer"
    >
      <Avatar login={person.login} src={person.avatarUrl} size={44} />
      <span className="contributor-main">
        <span className="contributor-name">{person.login}</span>
        <span className="contributor-meta">
          {formatNumber(person.contributions, lang)} {t.contributors.contributions}
        </span>
      </span>
      {typeof rank === "number" ? (
        <span className="rank">#{rank}</span>
      ) : (
        <span className="contributor-arrow" aria-hidden="true">
          <ArrowRight />
        </span>
      )}
    </a>
  )
}
