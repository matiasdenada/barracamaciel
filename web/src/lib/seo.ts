import type { Metadata } from 'next'

import { lines } from '@/content/lines'
import { productFullName, products, type Product } from '@/content/products'
import { site } from '@/content/site'

export const SITE_URL = 'https://www.barracamaciel.com'
export const DEFAULT_OG_IMAGE = '/images/h5M6HNWwz23ZLAUY0jADFb8sds.jpg'

/** Cuts text at a word boundary so search results don't truncate mid-word. */
export function clip(text: string, max = 155) {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…'
}

/** One place for a page's title, description, canonical URL and share card. */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  absoluteTitle = true
}: {
  title: string
  description: string
  path: string
  image?: string
  absoluteTitle?: boolean
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'es_UY',
      siteName: site.name,
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630 }]
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] }
  }
}

const lineOf = (p: Product) => lines.find((l) => l.slug === p.line)!

// Google shows ~60 characters of a title and ~155 of a description.
const TITLE_MAX = 65
const DESC_MAX = 155

export function productTitle(p: Product) {
  const name = productFullName(p)
  const tags = [...new Set(p.tags)].join(' y ')
  // Vitalpro names already include the delivery type; others get it when it fits.
  const withTags = `${name} - ${p.protein}, ${tags} | ${site.name}`
  const short = `${name} - ${p.protein} | ${site.name}`
  return name !== p.name || withTags.length > TITLE_MAX ? short : withTags
}

/** "Name: what it's for. Protein, delivery." then whole sentences of the product text while they fit. */
export function productDescription(p: Product) {
  const tags = [...new Set(p.tags)].join(' y ')
  const base = `${productFullName(p)}: ${p.short.trim()} ${p.protein}, ${tags}.`
  const sentences = p.description
    .replace(/\s+/g, ' ')
    .trim()
    .split(/(?<=\.)\s+/)
  let out = base
  for (const sentence of sentences) {
    if (`${out} ${sentence}`.length > DESC_MAX) break
    out += ` ${sentence}`
  }
  // No whole sentence fit but there's room: use the start of the text, cut at a word.
  if (out === base && DESC_MAX - base.length >= 40) out = clip(`${base} ${sentences.join(' ')}`, DESC_MAX)
  return out.length > DESC_MAX ? clip(out, DESC_MAX) : out
}

// ---------- Structured data (schema.org JSON-LD) ----------

const ORG_ID = `${SITE_URL}/#organization`

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': ORG_ID,
    name: site.name,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-512.png`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description:
      'Empresa familiar con más de 50 años de trayectoria en nutrición animal. Raciones de alta calidad para ganado vacuno de carne y lechero.',
    email: site.email,
    telephone: '+598 4352 2437',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address[0],
      addressLocality: 'Florida',
      addressRegion: 'Florida',
      addressCountry: 'UY'
    },
    geo: { '@type': 'GeoCoordinates', latitude: -34.0897438, longitude: -56.2000113 },
    hasMap: site.mapsUrl,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: '+598 4352 2437',
        areaServed: 'UY',
        availableLanguage: 'es'
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+598 92 122 128',
        url: site.whatsapp,
        areaServed: 'UY',
        availableLanguage: 'es'
      }
    ],
    sameAs: [site.instagram, site.facebook]
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: site.name,
    url: SITE_URL,
    inLanguage: 'es-UY',
    publisher: { '@id': ORG_ID }
  }
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`
    }))
  }
}

export function productJsonLd(p: Product) {
  const line = lineOf(p)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}${p.href}#product`,
    name: productFullName(p),
    url: `${SITE_URL}${p.href}`,
    image: p.images.map((i) => `${SITE_URL}/images/${i}`),
    description: [p.short.trim(), p.description.trim()].join(' '),
    brand: { '@type': 'Brand', name: line.name },
    manufacturer: { '@id': ORG_ID },
    category: 'Alimento balanceado para ganado bovino',
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Proteína', value: p.protein.replace(/\s*Prote[ií]na/i, '') },
      ...[...new Set(p.tags)].map((t) => ({ '@type': 'PropertyValue', name: 'Forma de suministro', value: t }))
    ]
  }
}

export function productListJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${p.href}`,
      name: productFullName(p)
    }))
  }
}
