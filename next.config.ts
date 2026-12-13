import type { NextConfig } from "next"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || ""

const nextConfig: NextConfig = {
  basePath,
  images: { unoptimized: true },
  poweredByHeader: false,
  ...(process.env.STATIC_EXPORT ? { output: "export" as const, trailingSlash: true } : {}),
}

export default nextConfig
