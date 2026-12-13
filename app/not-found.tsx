import Link from "next/link"
import { Logo } from "@/components/Logo"

export default function NotFound() {
  return (
    <main className="redirect-screen">
      <div className="notfound-box">
        <Logo size={44} />
        <p className="eyebrow">404</p>
        <h1>Seite nicht gefunden / Page not found</h1>
        <p className="muted">
          Vielleicht wurde sie geforkt. Maybe it got forked.
        </p>
        <div className="cta-row">
          <Link className="btn btn-primary" href="/de">
            Startseite / Home
          </Link>
        </div>
      </div>
    </main>
  )
}
