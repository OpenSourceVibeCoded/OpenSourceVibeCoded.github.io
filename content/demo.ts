import type { Contributor, Localized, Project } from "@/lib/types"

const org = "vibe-collective"

const readme = (name: string, description: string, benefit: Localized) => `# ${name}

${description}

## Why it exists

${benefit.en}

## Install

\`\`\`bash
git clone https://github.com/${org}/${name}.git
cd ${name}
\`\`\`

## Status

Early, but used daily. Issues and pull requests are welcome.

## License

MIT
`

type Seed = {
  name: string
  description: string
  benefit: Localized
  language: string
  topics: string[]
  stars: number
  forks: number
  issues: number
  updatedAt: string
  featured?: boolean
  homepage?: string
}

const seeds: Seed[] = [
  {
    name: "launchpad",
    description: "A landing page starter that scores 100 on Lighthouse out of the box.",
    benefit: {
      de: "In einer Stunde online: fertige Sections, sauberes SEO und Performance, die man nicht später reparieren muss.",
      en: "Online within an hour: ready-made sections, clean SEO and performance you do not have to fix later.",
    },
    language: "Astro",
    topics: ["landing-page", "starter", "seo", "performance"],
    stars: 2140,
    forks: 184,
    issues: 12,
    updatedAt: "2026-12-04T10:12:00Z",
    featured: true,
    homepage: "https://launchpad.example.com",
  },
  {
    name: "noted",
    description: "Local-first Markdown notes that never leave your device unless you say so.",
    benefit: {
      de: "Notizen, die dir gehören: lokal gespeichert, in Millisekunden durchsucht, ohne Account. Sync nur, wenn du ihn einschaltest.",
      en: "Notes that belong to you: stored locally, searched in milliseconds, no account. Sync only when you turn it on.",
    },
    language: "TypeScript",
    topics: ["markdown", "notes", "local-first", "tauri"],
    stars: 1284,
    forks: 97,
    issues: 8,
    updatedAt: "2026-12-11T18:40:00Z",
    featured: true,
  },
  {
    name: "openboard",
    description: "A minimal kanban board that syncs through Git, not through a subscription.",
    benefit: {
      de: "Projektboard ohne SaaS-Abo: Aufgaben liegen als Markdown im Repo, Änderungen kommen als Pull Request – nachvollziehbar und offlinefähig.",
      en: "A project board without a SaaS subscription: tasks live as Markdown in your repo, changes arrive as pull requests – traceable and offline-friendly.",
    },
    language: "TypeScript",
    topics: ["kanban", "git", "offline", "react"],
    stars: 876,
    forks: 64,
    issues: 15,
    updatedAt: "2026-12-09T08:05:00Z",
    featured: true,
  },
  {
    name: "pixelpeek",
    description: "Colour picker and pixel ruler for the browser, no screenshot detour.",
    benefit: {
      de: "Farbe und Abstand direkt im Browser messen. Zwei Klicks statt Screenshot, Bildeditor und Farbcode abschreiben.",
      en: "Measure colour and spacing right in the browser. Two clicks instead of screenshot, image editor and copying hex codes by hand.",
    },
    language: "TypeScript",
    topics: ["devtools", "color-picker", "browser-extension"],
    stars: 762,
    forks: 41,
    issues: 4,
    updatedAt: "2026-11-27T14:22:00Z",
  },
  {
    name: "cronbuddy",
    description: "Turn cron expressions into plain language and preview the next runs.",
    benefit: {
      de: "Cron-Ausdrücke in Klartext übersetzen und die nächsten Läufe sehen. Nie wieder raten, was „*/15 2 * * 1-5“ bedeutet.",
      en: "Translate cron expressions into plain language and preview the next runs. Never guess what “*/15 2 * * 1-5” means again.",
    },
    language: "Rust",
    topics: ["cron", "cli", "scheduler", "developer-tools"],
    stars: 611,
    forks: 38,
    issues: 6,
    updatedAt: "2026-12-01T09:30:00Z",
    homepage: "https://cronbuddy.example.com",
  },
  {
    name: "waveform",
    description: "A tiny audio visualiser web component for any audio element.",
    benefit: {
      de: "Schöne Audio-Visuals in drei Zeilen einbinden – ohne eine Audio-Bibliothek zu lernen oder die Zugänglichkeit zu vergessen.",
      en: "Drop beautiful audio visuals into any page in three lines – without learning an audio library or forgetting accessibility.",
    },
    language: "JavaScript",
    topics: ["audio", "web-components", "visualizer", "canvas"],
    stars: 543,
    forks: 47,
    issues: 3,
    updatedAt: "2026-11-19T21:10:00Z",
  },
  {
    name: "tinyfetch",
    description: "A 1 kB typed fetch wrapper with retries, timeouts and sane errors.",
    benefit: {
      de: "Weniger Boilerplate in jedem Projekt: typisierte Requests, Retries und Timeouts in einer Zeile statt in jeder Datei neu.",
      en: "Less boilerplate in every project: typed requests, retries and timeouts in one line instead of re-invented per file.",
    },
    language: "TypeScript",
    topics: ["fetch", "http", "typescript", "tiny"],
    stars: 431,
    forks: 29,
    issues: 2,
    updatedAt: "2026-11-08T11:44:00Z",
  },
  {
    name: "readme-forge",
    description: "Generate a useful README, badges and setup section from your repository.",
    benefit: {
      de: "Vom leeren Repo zur brauchbaren Doku: README, Badges und Setup-Abschnitt werden aus dem Code erzeugt – nicht aus dem Gedächtnis.",
      en: "From empty repo to usable docs: README, badges and setup section generated from the code – not from memory.",
    },
    language: "Python",
    topics: ["readme", "documentation", "cli", "automation"],
    stars: 389,
    forks: 33,
    issues: 9,
    updatedAt: "2026-10-30T16:02:00Z",
  },
  {
    name: "envault",
    description: "Validate, diff and share .env files without leaking secrets.",
    benefit: {
      de: "Keine kaputten Deployments wegen fehlender Variablen: .env-Dateien werden geprüft und verglichen, Secrets bleiben dabei maskiert.",
      en: "No more broken deploys from missing variables: .env files are validated and compared, with secrets masked the whole time.",
    },
    language: "Rust",
    topics: ["dotenv", "security", "deployment", "cli"],
    stars: 324,
    forks: 21,
    issues: 5,
    updatedAt: "2026-11-15T07:18:00Z",
  },
  {
    name: "dotfiles",
    description: "Our shared developer setup – one command, familiar machine.",
    benefit: {
      de: "Neuer Rechner, ein Befehl, vertraute Umgebung. Onboarding in Minuten statt in einem verlorenen Nachmittag.",
      en: "New machine, one command, familiar environment. Onboarding in minutes instead of a lost afternoon.",
    },
    language: "Shell",
    topics: ["dotfiles", "setup", "developer-experience"],
    stars: 182,
    forks: 26,
    issues: 1,
    updatedAt: "2026-12-06T13:55:00Z",
  },
]

export const demoProjects: Project[] = seeds.map((seed, index) => ({
  id: `demo-${index + 1}`,
  name: seed.name,
  description: seed.description,
  benefit: seed.benefit,
  url: `https://github.com/${org}/${seed.name}`,
  homepage: seed.homepage ?? null,
  stars: seed.stars,
  forks: seed.forks,
  openIssues: seed.issues,
  language: seed.language,
  topics: seed.topics,
  updatedAt: seed.updatedAt,
  archived: false,
  license: "MIT",
  readme: readme(seed.name, seed.description, seed.benefit),
  demo: true,
  featured: seed.featured ?? false,
}))

export const demoContributors: Contributor[] = [
  { login: "lena-vibes", avatarUrl: null, contributions: 412, repos: ["noted", "openboard", "waveform"], url: "https://github.com/lena-vibes", demo: true },
  { login: "mika-builds", avatarUrl: null, contributions: 366, repos: ["launchpad", "tinyfetch", "dotfiles"], url: "https://github.com/mika-builds", demo: true },
  { login: "sara-ships", avatarUrl: null, contributions: 298, repos: ["openboard", "cronbuddy"], url: "https://github.com/sara-ships", demo: true },
  { login: "jonas-dev", avatarUrl: null, contributions: 241, repos: ["pixelpeek", "envault", "readme-forge"], url: "https://github.com/jonas-dev", demo: true },
  { login: "nova-codes", avatarUrl: null, contributions: 187, repos: ["noted", "launchpad"], url: "https://github.com/nova-codes", demo: true },
  { login: "tarik-ui", avatarUrl: null, contributions: 143, repos: ["waveform", "launchpad"], url: "https://github.com/tarik-ui", demo: true },
  { login: "emi-labs", avatarUrl: null, contributions: 96, repos: ["readme-forge", "dotfiles"], url: "https://github.com/emi-labs", demo: true },
  { login: "rahul-oss", avatarUrl: null, contributions: 74, repos: ["tinyfetch", "envault"], url: "https://github.com/rahul-oss", demo: true },
]

export const demoOrgName = "Vibe Collective"
