export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "")

/** usePathname() may include the deployment basePath – strip it for comparing routes. */
export function stripBasePath(pathname: string) {
  if (basePath && pathname.startsWith(basePath)) {
    return pathname.slice(basePath.length) || "/"
  }
  return pathname || "/"
}
