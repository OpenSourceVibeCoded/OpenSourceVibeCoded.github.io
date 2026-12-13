import { defaultUrlTransform } from "react-markdown"

/**
 * READMEs use paths relative to the repository ("docs/shot.png", "./LICENSE").
 * Rendered on this site they would point at our own domain and break, so
 * rewrite them to GitHub: images to raw files, links to the file view.
 * HEAD always resolves to the default branch.
 */
export function readmeUrlTransform(repoUrl: string) {
  const match = repoUrl.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+?)\/?$/i)
  const owner = match?.[1]
  const repo = match?.[2]

  return (url: string, key: string): string => {
    const safe = defaultUrlTransform(url)
    if (!owner || !repo || !safe) return safe
    // Absolute URLs, protocol-relative URLs, mailto:, in-page anchors: leave alone.
    if (/^[a-z][a-z0-9+.-]*:/i.test(safe) || safe.startsWith("//") || safe.startsWith("#")) return safe

    const path = safe.replace(/^\.\//, "").replace(/^\//, "")
    if (key === "src") return `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${path}`
    return `https://github.com/${owner}/${repo}/blob/HEAD/${path}`
  }
}
