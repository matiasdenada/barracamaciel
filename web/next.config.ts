import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Static site on Vercel: every page is pre-rendered to plain HTML.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: false
}

export default nextConfig
