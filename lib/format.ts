import { localeOf, type Lang } from "@/lib/i18n"

export function formatNumber(value: number, lang: Lang) {
  return new Intl.NumberFormat(localeOf(lang)).format(value)
}

export function formatDate(iso: string, lang: Lang) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return "—"
  return new Intl.DateTimeFormat(localeOf(lang), {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date)
}

export function githubUrl(org: string, repo: string) {
  return `https://github.com/${org}/${repo}`
}
