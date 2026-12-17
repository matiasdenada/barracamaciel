import type { MetadataRoute } from 'next'

import { products } from '@/content/products'

export const dynamic = 'force-static'

const base = 'https://www.barracamaciel.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/productos', ...products.map((p) => p.href)].map((path) => ({ url: base + (path === '/' ? '/' : path) }))
}
