import { lines } from '@/content/lines'
import { productFullName, products } from '@/content/products'

import type { SearchEntry } from './search'

// The search index is built from products.ts and lines.ts, so editing a product updates search.
// Products only: no home page or catalog entries.

// Generic words every product should match (people search "ración", "balanceado"…).
const GENERIC =
  'producto productos alimento racion raciones balanceado concentrado nutricion ganado bovino bovinos vacuno vaca vacas'

// Search thumbnails (cropped with extra margin) live in /images/s2, named after the card image.
// A product without one falls back to its card image (see the <img onError> in the dialog).
const thumb = (cardImage: string) => `/images/s2/${cardImage.slice(0, 20)}.webp`

const byLine = new Map(lines.map((l) => [l.slug, l]))

export const searchIndex: SearchEntry[] = products.map((p) => {
  const line = byLine.get(p.line)!
  const tags = [...new Set(p.tags)]
  const salt = p.salt ? ` · ${p.salt}` : ''
  const bag = p.bag ? ` · Bolsa de ${p.bag}` : ''
  // Dairy words only for products that are actually for dairy animals.
  const dairy = /leche/i.test(p.short) ? 'tambo guachera' : ''
  return {
    url: p.href,
    title: productFullName(p),
    // What it's for goes first, so the words people search aren't cut off by the 2-line limit.
    description: `${p.short.trim()} ${p.protein}${salt} · ${tags.join(' y ')}${bag}`,
    keywords: [line.name, ...tags, p.protein, line.searchKeywords, dairy].join(' '),
    // Not line.description: it covers the whole line, so it made Henoplus 14 (beef only) match "leche".
    p: [p.description, GENERIC],
    short: p.short.trim(),
    meta: `${p.protein}${salt} · ${tags.join(' y ')}${bag}`,
    body: p.description,
    image: thumb(p.cardImage),
    fallbackImage: `/images/${p.cardImage}`
  }
})
