import Link from "next/link"
import { Logo } from "@/components/Logo"
import { dict } from "@/lib/i18n"

/** Rendered outside the [lang] tree, so it speaks both languages. */
export default function NotFound() {
  const { de, en } = dict

  return (
    <main className="redirect-screen">
      <div className="notfound-box">
        <Logo size={44} />
        <p className="eyebrow">{de.notFound.title}</p>
        <h1>Seite nicht gefunden / Page not found</h1>
        <p className="muted">{de.notFound.text}</p>
        <p className="muted">{en.notFound.text}</p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/de">
            {de.notFound.cta}
          </Link>
          <Link className="btn btn-soft" href="/en">
            {en.notFound.cta}
          </Link>
        </div>
      </div>
    </main>
  )
}
