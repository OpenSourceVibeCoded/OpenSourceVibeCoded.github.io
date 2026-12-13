# Vibe Collective — Open-Source-Org-Website

Website für eine GitHub-Organisation: Startseite, Projekte **mit Nutzen**,
Contributors und ein DE/EN-Umschalter. Gebaut mit Next.js (App Router),
TypeScript und purem CSS. Projekte, Stars und Contributors kommen live aus der
GitHub-API – mit hübschen Demo-Daten als Fallback, damit die Seite auch ohne
Token und vor der ersten Konfiguration gut aussieht.

## Schnellstart

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

→ http://localhost:3000 (leitet automatisch auf `/de` oder `/en`)

## Deine Organisation verbinden

Alles Wichtige steckt in **einer** Datei: `.env.local` (siehe `.env.example`).

```env
NEXT_PUBLIC_GITHUB_ORG=deine-org
NEXT_PUBLIC_SITE_NAME=Dein Name
NEXT_PUBLIC_CONTACT_EMAIL=hallo@deine-org.dev
GITHUB_TOKEN=ghp_...        # optional, aber empfohlen
```

- `NEXT_PUBLIC_SITE_URL` (optional) ist die öffentliche Adresse der Seite – für
  Canonical-Links, hreflang, Open Graph und `sitemap.xml`. Standard:
  `https://<org>.github.io` (plus Base-Path).
- `NEXT_PUBLIC_GITHUB_ORG` ist der reine Org-Slug (`vercel`, nicht die ganze URL).
- `GITHUB_TOKEN` hebt das API-Limit von 60 auf 5.000 Requests/Stunde. Ein
  **read-only** Classic Token ohne Scopes reicht. Der Token bleibt serverseitig.
- Ohne gültige Org zeigt die Seite Demo-Daten und einen Hinweis-Banner.
- Wenn die API mal nicht erreichbar ist (Rate-Limit, Tippfehler), fällt die Seite
  automatisch auf die Demo-Daten zurück, statt mit einem Fehler abzubrechen.

## Was wo geändert wird

| Ich will … | Datei |
| --- | --- |
| Org-Name, Seitentitel, Kontakt | `.env.local` |
| Den **Nutzen** eines Projekts erklären | `content/projects.ts` |
| Projekte auf der Startseite anpinnen / verstecken | `content/projects.ts` |
| Demo-Inhalte (ohne GitHub-Verbindung) | `content/demo.ts` |
| Texte DE/EN | `lib/i18n.ts` |
| Logo / Favicon | `components/Logo.tsx`, `app/icon.svg` |
| Farben, Abstände, Layout | `app/globals.css` |
| Repos ausblenden / Fetch-Limit | `site.config.ts` |

### Nutzen pro Projekt

Die GitHub-Beschreibung erklärt *was* ein Projekt ist. Der Nutzen-Satz erklärt,
*warum* es existiert – und wird auf jeder Karte und Detailseite prominent gezeigt.
Einfach in `content/projects.ts` ergänzen:

```ts
export const projectOverrides: Record<string, ProjectOverride> = {
  "mein-repo": {
    benefit: {
      de: "Was es im Alltag leichter macht – in einem Satz.",
      en: "What it makes easier in daily work – in one sentence.",
    },
    featured: true,
  },
}
```

Ohne Override wird die GitHub-Beschreibung als Nutzen verwendet.

## Seiten

- `/de` · `/en` – Startseite: Hero, Live-Statistiken, ausgewählte Projekte,
  Arbeitsweise, Contributors, Join-CTA
- `/de/projects` – alle Repos, Suche, Sprachfilter und Sortierung
  (Stars / zuletzt aktualisiert / Name); Filter stehen in der URL und sind teilbar
- `/de/projects/[name]` – Detailseite mit Nutzen, README (Markdown), Clone-Befehl
  und den Contributors des Repos. Relative Bilder und Links im README zeigen
  automatisch auf GitHub.
- `/de/contributors` – alle Contributors, aggregiert über alle Repos
- `/de/about` – Haltung, Werte, Stack, Kontakt

`/` wählt einmalig die Browsersprache und merkt sich die Wahl.

Dazu erzeugt der Build `sitemap.xml` und `robots.txt`; jede Seite hat
Canonical-URL, hreflang-Alternativen (DE/EN) und Open-Graph-Tags.

## Daten & Caching

- Repos: `GET /orgs/{org}/repos` (Forks und ausgeschlossene Repos werden gefiltert)
- Contributors: pro Repo aggregiert, Bots fliegen raus, nach Contributions sortiert
- README: nur auf der Detailseite geladen
- `fetch` cached 30 Minuten (`revalidate: 1800`)

Bei einem normalen Next-Deployment wird die Seite statisch gebaut; neue Daten
kommen beim nächsten Deploy. Auf Vercel z. B. einen täglichen Deploy-Hook per
Cron einrichten – oder `revalidate` in `lib/github.ts` anpassen.

## Deployment

### Vercel (empfohlen)

Repo pushen, in Vercel importieren, die drei `NEXT_PUBLIC_*`-Variablen und
`GITHUB_TOKEN` setzen. Fertig.

### GitHub Pages (statisch)

```bash
npm run build:static
```

Der Ordner `out/` ist die komplette Seite. Für eine **Projektseite**
(`https://org.github.io/repo/`) zusätzlich setzen:

```env
NEXT_PUBLIC_BASE_PATH=/repo
```

und `out/` per Actions-Workflow nach `gh-pages` schieben (die Datei
`out/.nojekyll` wird automatisch erzeugt). Für eine Org-Seite
(`https://org.github.io`) bleibt `NEXT_PUBLIC_BASE_PATH` leer.

Der fertige Workflow liegt unter `.github/workflows/deploy-pages.yml`:
Repo → Settings → Pages → Source „GitHub Actions“, dann unter
Settings → Secrets and variables → Actions → **Variables** die Werte
`ORG`, `SITE_NAME`, `CONTACT_EMAIL` (und ggf. `BASE_PATH`, `SITE_URL`) anlegen.
(Variablennamen dürfen bei GitHub nicht mit `GITHUB_` beginnen.)
Er deployt bei jedem Push und zusätzlich täglich per Cron.

> Da bei statischem Export zur Build-Zeit gefetcht wird, läuft der
> GitHub-Actions-Job am besten täglich (cron) – dann bleiben Stars und
> Contributors frisch.

## Skripte

```bash
npm run dev          # Entwicklung
npm run build        # Produktions-Build (Server/ISR)
npm run start        # Produktions-Server
npm run build:static # statischer Export nach ./out
npm run typecheck    # TypeScript prüfen
```

## Lizenz

MIT – fork it, vibe it, ship it.
