import type { MetadataRoute } from 'next'

import { products } from '@/content/products'

export const dynamic = 'force-static'

const base = 'https://www.barracamaciel.com'

// lastModified = when the site was built (every content change ships as a new build).
const built = new Date()

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/productos', ...products.map((p) => p.href)].map((path) => ({
    url: base + (path === '/' ? '/' : path),
    lastModified: built
  }))
}
