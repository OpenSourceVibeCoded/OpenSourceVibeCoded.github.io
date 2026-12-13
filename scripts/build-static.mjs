import { spawnSync } from "node:child_process"
import { writeFileSync, existsSync } from "node:fs"
import { join } from "node:path"

// Produces a fully static site in ./out (GitHub Pages, Netlify, S3, …).
process.env.STATIC_EXPORT = "1"

const result = spawnSync("npm run build", {
  stdio: "inherit",
  env: process.env,
  shell: true,
})

if (result.status !== 0) process.exit(result.status ?? 1)

// GitHub Pages would otherwise ignore the _next folder.
const outDir = join(process.cwd(), "out")
if (existsSync(outDir)) {
  writeFileSync(join(outDir, ".nojekyll"), "")
  console.log("\n✓ Static export ready in ./out (with .nojekyll)")
}
