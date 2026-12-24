import { searchIndex } from './search-index'

export type SearchEntry = {
  url: string
  title: string
  description: string
  keywords: string
  p: string[]
  /** The two halves of the description, so the matching one can go first. */
  short?: string
  meta?: string
  /** Product description, quoted in the results when it is the only place the query appears. */
  body?: string
  image?: string | null
  fallbackImage?: string
}

export type SearchResult = SearchEntry & { score: number }

export const normalize = (s: string) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const tokens = (s: string) =>
  normalize(s)
    .split(/[^a-z0-9]+/)
    .filter(Boolean)

const STOP = new Set('de del la el los las y e o para con en a al un una por que se mi su lo'.split(' '))

function lev(a: string, b: string) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0]
    d[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = d[j]
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return d[b.length]
}

// Same ranking as the live site: every query word must match a field
// (exact > prefix > stem > typo), weighted by field, with a bonus when the title contains the query.
function score(e: SearchEntry, query: string, typos: boolean) {
  const q = tokens(query).filter((w) => !STOP.has(w) && (w.length > 1 || /\d/.test(w)))
  if (!q.length) return 0
  const fields: [string[], number][] = [
    [tokens(e.title), 10],
    [tokens(e.keywords), 6],
    [tokens(e.description), 4],
    [tokens(e.p.join(' ')), 2]
  ]
  let total = 0
  for (const w of q) {
    let best = 0
    for (const [toks, weight] of fields) {
      for (const x of toks) {
        let m = 0
        if (x === w) m = 1
        else if (x.startsWith(w) && (w.length >= 2 || /\d/.test(w))) m = 0.75
        else if (w.length >= 5 && x.length >= 4 && w.startsWith(x) && w.length - x.length <= 2) m = 0.6
        else if (
          typos &&
          w.length >= 5 &&
          /^[a-z]+$/.test(w) &&
          Math.abs(x.length - w.length) <= 2 &&
          lev(x, w) <= (w.length >= 8 ? 2 : 1)
        )
          m = 0.5
        best = Math.max(best, m * weight)
      }
    }
    if (!best) return 0
    total += best
  }
  const nq = normalize(query).trim()
  const nt = normalize(e.title)
  if (nq.length > 2 && nt.includes(nq)) total += 8
  if (nq && nt.startsWith(nq)) total += 4
  return total
}

export function search(query: string): SearchResult[] {
  if (!query.trim()) return []
  const run = (typos: boolean) =>
    searchIndex
      .map((e) => ({ ...e, score: score(e, query, typos) }))
      .filter((r) => r.score > 0)
      .map((r) => ({ ...r, description: visibleText(r, query) }))
      .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'es', { numeric: true }))
  // Guess at typos only when nothing really matches, so "terneras" doesn't bring up "terneros".
  const exact = run(false)
  return exact.length ? exact : run(true)
}

// The text shown under a result. If the query is only in the product description, quote that part,
// so it's always clear why a product came up.
function visibleText(e: SearchEntry, query: string): string {
  const matches = (t: string) => highlight(t, query).some((p) => p.match)
  if (e.short && e.meta && !matches(e.title) && !matches(e.short) && matches(e.meta)) return `${e.meta}. ${e.short}`
  if (!e.body || matches(e.title) || matches(e.description)) return e.description
  const sentence = e.body.split(/(?<=\.)\s+/).find(matches)
  if (!sentence) return e.description
  const parts = highlight(sentence, query)
  const before = parts
    .slice(
      0,
      parts.findIndex((p) => p.match)
    )
    .map((p) => p.text)
    .join('')
  if (before.length <= 40) return sentence
  return '…' + sentence.slice(before.lastIndexOf(' ', before.length - 25) + 1)
}

// Splits text into [plain, match] parts: a word is highlighted where it starts with a query word.
export function highlight(text: string, query: string): { text: string; match: boolean }[] {
  const q = normalize(query)
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 || /\d/.test(w))
  if (!q.length) return [{ text, match: false }]
  const out: { text: string; match: boolean }[] = []
  text.split(/([A-Za-zÀ-ÿ0-9]+)/).forEach((part, i) => {
    if (i % 2 === 0) {
      if (part) out.push({ text: part, match: false })
      return
    }
    const n = normalize(part)
    let len = 0
    for (const w of q) if (n.startsWith(w) && w.length > len) len = w.length
    if (len) {
      out.push({ text: part.slice(0, len), match: true })
      if (part.length > len) out.push({ text: part.slice(len), match: false })
    } else out.push({ text: part, match: false })
  })
  return out
}
