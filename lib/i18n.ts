export type Lang = "de" | "en"

export const langs = ["de", "en"] as const

export function isLang(value: string): value is Lang {
  return value === "de" || value === "en"
}

export function localeOf(lang: Lang) {
  return lang === "de" ? "de-DE" : "en-US"
}

const de = {
  meta: {
    title: "Open Source, mit Vibes",
    description:
      "Eine kleine Open-Source-Organisation: Werkzeuge, die einfach funktionieren. Projekte, Nutzen und die Menschen dahinter.",
  },
  nav: {
    start: "Start",
    projects: "Projekte",
    contributors: "Contributors",
    about: "Über uns",
  },
  actions: {
    github: "GitHub",
    viewRepo: "Repo öffnen",
    viewDemo: "Live-Demo",
    viewAll: "Alle ansehen",
    back: "Zurück",
    copy: "Kopieren",
    copied: "Kopiert",
    join: "Mitmachen",
    details: "Details ansehen",
  },
  labels: {
    benefit: "Nutzen",
    stars: "Stars",
    forks: "Forks",
    issues: "Issues",
    updated: "Aktualisiert",
    language: "Sprache",
    archived: "Archiviert",
    topics: "Themen",
    contributors: "Contributors",
    projects: "Projekte",
    readme: "README",
    demo: "Demo-Daten",
    license: "Lizenz",
  },
  hero: {
    eyebrow: "Open Source · vibe coded",
    titleA: "Wir bauen Werkzeuge,",
    titleB: "die einfach funktionieren.",
    lede: "Eine kleine Open-Source-Organisation mit einer Handvoll Projekten, die echte Probleme lösen: lokal-first, schnell und ohne Account-Zwang. Alles einsehbar, alles forkbar.",
    ctaGithub: "Auf GitHub ansehen",
    ctaProjects: "Projekte entdecken",
    note: "100 % Open Source. Kein Tracking, keine Paywall, kein Bullshit.",
  },
  stats: {
    repos: "Projekte",
    stars: "Stars zusammen",
    contributors: "Contributors",
    languages: "Sprachen",
  },
  featured: {
    eyebrow: "Ausgewählt",
    title: "Projekte mit echtem Nutzen",
    desc: "Keine 200-Repo-Wüste. Eine Handvoll Tools, die ein Problem lösen – und ein Satz, der erklärt, warum es sie gibt.",
    cta: "Alle Projekte",
    empty: "Die ersten öffentlichen Projekte sind in Arbeit – schau bald wieder vorbei.",
  },
  pillars: {
    eyebrow: "Wie wir arbeiten",
    title: "Vibe Coding, aber mit Substanz",
    desc: "Schnell starten heißt nicht, Müll abliefern. Diese drei Regeln gelten für jedes Repo.",
    p1Title: "Vibe first",
    p1Text:
      "Wir fangen mit dem Gefühl an, nicht mit dem Lastenheft. Prototyp am ersten Tag, ehrliches Feedback am zweiten.",
    p2Title: "Open by default",
    p2Text:
      "Issues, Entscheidungen, Roadmap: alles öffentlich. Wer mitreden oder mitbauen will, kann sofort einsteigen.",
    p3Title: "Nutzen vor Hype",
    p3Text:
      "Kein Tool, das nur auf der Startseite gut aussieht. Es muss den Alltag messbar leichter machen – sonst fliegt es raus.",
  },
  contributors: {
    eyebrow: "Menschen",
    title: "Wer dahinter steckt",
    desc: "Vibe Coding heißt nicht allein. Diese Leute schreiben Code, öffnen Issues und halten die Projekte am Leben.",
    cta: "Alle Contributors",
    contributions: "Contributions",
    repos: "Projekte",
    empty: "Noch keine Contributors gefunden.",
  },
  projects: {
    eyebrow: "Projekte",
    title: "Alles, was wir bauen",
    desc: "Jedes Projekt mit einem klaren Satz zum Nutzen. Filtere nach Sprache oder such direkt nach dem, was du brauchst.",
    search: "Projekt suchen…",
    allLanguages: "Alle Sprachen",
    empty: "Kein Projekt gefunden. Andere Suche probieren?",
    count: "Projekte",
    countOne: "Projekt",
    sortLabel: "Sortieren",
    sortStars: "Beliebteste zuerst",
    sortUpdated: "Zuletzt aktualisiert",
    sortName: "Name (A–Z)",
    reset: "Filter zurücksetzen",
  },
  project: {
    benefitTitle: "Warum es das gibt",
    benefitDesc: "Der konkrete Nutzen – ohne Marketing.",
    readmeTitle: "README",
    contributorsTitle: "Contributors",
    clone: "Klonen",
    archivedHint: "Dieses Projekt wird nicht mehr aktiv gepflegt.",
    demoHint: "Demo-Projekt: Verbinde deine GitHub-Organisation, um echte Daten zu sehen.",
    notFound: "Projekt nicht gefunden.",
    noReadme: "Für dieses Projekt gibt es noch keine README.",
    metaDescription: "Open-Source-Projekt",
  },
  contributorsPage: {
    eyebrow: "Community",
    title: "Die Menschen hinter dem Code",
    desc: "Contributions aus allen öffentlichen Repos, zusammengezählt. Ohne diese Leute gäbe es hier nichts zu klicken.",
    ctaTitle: "Hier ist noch Platz",
    ctaText:
      "Gute erste Issues, freundliche Reviews, kein Gatekeeping. Fork, bau, öffne einen Pull Request – so einfach ist der Einstieg.",
    ctaButton: "Auf GitHub mitmachen",
    total: "Contributions insgesamt",
  },
  about: {
    eyebrow: "Über uns",
    title: "Open Source ist ein Versprechen",
    p1: "Für uns ist Open Source kein Marketing-Kanal, sondern die Standardeinstellung. Was wir bauen, kann jeder lesen, kopieren, verändern und weiterverwenden – solange es offen bleibt.",
    p2: "Wir sind ein kleines Team aus Leuten, die abends Ideen bauen und morgens feststellen, dass andere sie auch brauchen. Genau deshalb bleibt alles öffentlich: Code, Entscheidungen und der ganze unglamouröse Rest.",
    stackTitle: "Womit wir bauen",
    stack: "TypeScript · Next.js · React · Rust · Python · Tauri · Tailwind",
    valuesTitle: "Was du erwarten kannst",
    v1: "Schnelle Antworten auf Issues – auch ein „Nein“ ist eine Antwort.",
    v2: "Keine Telemetrie, keine versteckten Konten, keine Dark Patterns.",
    v3: "MIT- oder Apache-Lizenz, wo es geht. Forken ist ausdrücklich erwünscht.",
    joinTitle: "Mitmachen",
    joinText:
      "Du hast eine Idee, einen Bug gefunden oder willst ein Projekt übernehmen? Öffne ein Issue oder schreib uns direkt. Wir beißen nicht.",
    joinCta: "Organisation auf GitHub",
  },
  footer: {
    tagline: "Werkzeuge, die einfach funktionieren. Offen für alle, die mitbauen wollen.",
    links: "Seiten",
    elsewhere: "Anderswo",
    built: "Gebaut mit Next.js und viel Kaffee.",
    source: "Quellcode auf GitHub",
    noTracking: "Kein Tracking, keine Cookies, keine Analyse.",
  },
  demo: {
    bannerTitle: "Demo-Daten aktiv",
    banner:
      "Trage deine GitHub-Org in die .env.local ein, um echte Projekte, Stars und Contributors zu sehen.",
    emptyTitle: "Bald hier",
    empty: "Die ersten öffentlichen Projekte sind in Arbeit. Bis dahin siehst du Beispielprojekte.",
    errorTitle: "Offline-Ansicht",
    error: "GitHub war beim letzten Build nicht erreichbar. Gezeigt werden Beispielprojekte.",
    badge: "Demo",
  },
  notFound: {
    title: "404",
    text: "Diese Seite existiert nicht (mehr). Vielleicht wurde sie geforkt.",
    cta: "Zurück zur Startseite",
  },
}

type SameShape<T> = {
  [K in keyof T]: T[K] extends string ? string : SameShape<T[K]>
}

const en: SameShape<typeof de> = {
  meta: {
    title: "Open source, with vibes",
    description:
      "A small open-source organisation: tools that simply work. Projects, their purpose and the people behind them.",
  },
  nav: {
    start: "Home",
    projects: "Projects",
    contributors: "Contributors",
    about: "About",
  },
  actions: {
    github: "GitHub",
    viewRepo: "Open repo",
    viewDemo: "Live demo",
    viewAll: "View all",
    back: "Back",
    copy: "Copy",
    copied: "Copied",
    join: "Join in",
    details: "See details",
  },
  labels: {
    benefit: "Why it matters",
    stars: "Stars",
    forks: "Forks",
    issues: "Issues",
    updated: "Updated",
    language: "Language",
    archived: "Archived",
    topics: "Topics",
    contributors: "Contributors",
    projects: "Projects",
    readme: "README",
    demo: "Demo data",
    license: "License",
  },
  hero: {
    eyebrow: "Open source · vibe coded",
    titleA: "We build tools",
    titleB: "that simply work.",
    lede: "A small open-source organisation with a handful of projects that solve real problems: local-first, fast, no account required. Everything readable, everything forkable.",
    ctaGithub: "View on GitHub",
    ctaProjects: "Explore projects",
    note: "100% open source. No tracking, no paywall, no nonsense.",
  },
  stats: {
    repos: "Projects",
    stars: "Stars combined",
    contributors: "Contributors",
    languages: "Languages",
  },
  featured: {
    eyebrow: "Selected",
    title: "Projects with a purpose",
    desc: "Not a wasteland of 200 repos. A handful of tools that solve a problem – plus one sentence explaining why they exist.",
    cta: "All projects",
    empty: "The first public projects are in the works – check back soon.",
  },
  pillars: {
    eyebrow: "How we work",
    title: "Vibe coding, but with substance",
    desc: "Moving fast does not mean shipping junk. Three rules apply to every repo.",
    p1Title: "Vibe first",
    p1Text:
      "We start with the feeling, not the spec. Prototype on day one, honest feedback on day two.",
    p2Title: "Open by default",
    p2Text:
      "Issues, decisions, roadmap: all public. If you want a say or want to build, you can start today.",
    p3Title: "Purpose over hype",
    p3Text:
      "No tool that only looks good on a landing page. It has to make daily work measurably easier – or it gets cut.",
  },
  contributors: {
    eyebrow: "People",
    title: "The humans behind it",
    desc: "Vibe coding is not a solo sport. These people write code, open issues and keep the projects alive.",
    cta: "All contributors",
    contributions: "Contributions",
    repos: "Projects",
    empty: "No contributors found yet.",
  },
  projects: {
    eyebrow: "Projects",
    title: "Everything we build",
    desc: "Every project with one clear sentence about its purpose. Filter by language or search for what you need.",
    search: "Search projects…",
    allLanguages: "All languages",
    empty: "No project found. Try a different search?",
    count: "projects",
    countOne: "project",
    sortLabel: "Sort",
    sortStars: "Most popular first",
    sortUpdated: "Recently updated",
    sortName: "Name (A–Z)",
    reset: "Reset filters",
  },
  project: {
    benefitTitle: "Why this exists",
    benefitDesc: "The concrete benefit – no marketing.",
    readmeTitle: "README",
    contributorsTitle: "Contributors",
    clone: "Clone",
    archivedHint: "This project is no longer actively maintained.",
    demoHint: "Demo project: connect your GitHub organisation to see real data.",
    notFound: "Project not found.",
    noReadme: "This project does not have a README yet.",
    metaDescription: "Open-source project",
  },
  contributorsPage: {
    eyebrow: "Community",
    title: "The people behind the code",
    desc: "Contributions across all public repos, added up. Without these people there would be nothing to click here.",
    ctaTitle: "Room for you",
    ctaText:
      "Good first issues, friendly reviews, no gatekeeping. Fork, build, open a pull request – that is the whole onboarding.",
    ctaButton: "Join on GitHub",
    total: "Contributions total",
  },
  about: {
    eyebrow: "About",
    title: "Open source is a promise",
    p1: "To us, open source is not a marketing channel, it is the default. Anything we build can be read, copied, changed and reused by anyone – as long as it stays open.",
    p2: "We are a small team of people who build ideas at night and find out the next morning that others need them too. That is exactly why everything stays public: code, decisions and all the unglamorous rest.",
    stackTitle: "What we build with",
    stack: "TypeScript · Next.js · React · Rust · Python · Tauri · Tailwind",
    valuesTitle: "What you can expect",
    v1: "Fast replies on issues – a “no” is an answer too.",
    v2: "No telemetry, no hidden accounts, no dark patterns.",
    v3: "MIT or Apache licences wherever possible. Forking is encouraged.",
    joinTitle: "Get involved",
    joinText:
      "Got an idea, found a bug or want to take over a project? Open an issue or write to us. We do not bite.",
    joinCta: "Organisation on GitHub",
  },
  footer: {
    tagline: "Tools that simply work. Open to everyone who wants to build.",
    links: "Pages",
    elsewhere: "Elsewhere",
    built: "Built with Next.js and a lot of coffee.",
    source: "Source on GitHub",
    noTracking: "No tracking, no cookies, no analytics.",
  },
  demo: {
    bannerTitle: "Demo data active",
    banner:
      "Add your GitHub org to .env.local to see real projects, stars and contributors.",
    emptyTitle: "Coming soon",
    empty: "The first public projects are in the works. Until then you are looking at sample projects.",
    errorTitle: "Offline view",
    error: "GitHub could not be reached during the last build. Showing sample projects.",
    badge: "Demo",
  },
  notFound: {
    title: "404",
    text: "This page does not exist (anymore). Maybe it got forked.",
    cta: "Back to home",
  },
}

export const dict = { de, en }

export type Dict = (typeof dict)[Lang]
