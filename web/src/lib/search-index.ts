import { lines } from '@/content/lines'
import { products } from '@/content/products'
import pages from '@/content/search-pages.json'

import type { SearchEntry } from './search'

// The search index is built from products.ts and lines.ts, so editing a product updates search.
// Only the "Todos los productos" and home entries are hand-written (search-pages.json).

// Generic words every product should match (people search "ración", "balanceado"…).
const GENERIC = 'alimento racion raciones balanceado concentrado nutricion ganado bovino bovinos vacuno vaca vacas'

// Search thumbnails (cropped with extra margin) live in /images/s2, named after the card image.
// A product without one falls back to its card image (see the <img onError> in the dialog).
const thumb = (cardImage: string) => `/images/s2/${cardImage.slice(0, 20)}.webp`

const byLine = new Map(lines.map((l) => [l.slug, l]))

const productEntries: SearchEntry[] = products.map((p) => {
  const line = byLine.get(p.line)!
  const tags = [...new Set(p.tags)]
  // Several Vitalpro products share a name; tell them apart by delivery type.
  const sameName = products.filter((o) => o.name === p.name).length > 1
  return {
    url: p.href,
    title: sameName ? `${p.name} ${tags.join(' ')}` : p.name,
    description: `${p.protein} · ${tags.join(' y ')}. ${p.short.trim()}`,
    keywords: [line.name, ...tags, p.protein, line.searchKeywords].join(' '),
    p: [p.description, line.description, GENERIC],
    image: thumb(p.cardImage),
    fallbackImage: `/images/${p.cardImage}`,
    variant: null
  }
})

export const searchIndex: SearchEntry[] = [...productEntries, ...(pages as SearchEntry[])]
