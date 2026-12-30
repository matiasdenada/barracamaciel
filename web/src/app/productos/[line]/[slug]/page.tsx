import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { IconWhatsapp } from '@/components/icons/brand'
import { Gallery } from '@/components/products/gallery'
import { Tag } from '@/components/products/product-card'
import { ScrollToLink } from '@/components/products/scroll-to-link'
import { TechSheetTable } from '@/components/products/tech-sheet-table'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { LinesGrid } from '@/components/site/lines-grid'
import { JsonLd } from '@/components/site/json-ld'
import { lineHref, lines } from '@/content/lines'
import { productFullName, products } from '@/content/products'
import { breadcrumbJsonLd, pageMetadata, productDescription, productTitle } from '@/lib/seo'
import { site } from '@/content/site'
import { techSheets } from '@/content/tech-sheets'
import { LUCIDE_STROKE_SM_CLASS } from '@/utils/lucideIconStrokeClass'

type Params = { line: string; slug: string }

export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ line: p.line, slug: p.slug }))
}

const find = ({ line, slug }: Params) => products.find((p) => p.line === line && p.slug === slug)

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = find(await params)
  if (!p) return {}
  return pageMetadata({
    title: productTitle(p),
    description: productDescription(p),
    path: p.href,
    image: `/og/${p.slug}.jpg`
  })
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const p = find(await params)
  if (!p) notFound()

  const line = lines.find((l) => l.slug === p.line)!
  // Follows the site's structure: home, catalog, product line, product.
  const trail = [
    { name: 'Inicio', path: '/' },
    { name: 'Productos', path: '/productos' },
    { name: line.name, path: lineHref(line.slug) },
    { name: productFullName(p), path: p.href }
  ]

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(trail)]} />
      <section className="flex flex-col items-center gap-4 bg-white px-5 pt-2 pb-16 md:px-8 md:pt-8 md:pb-16 lg:px-16 lg:pt-12">
        {/* Mobile: above the gallery, which comes first. From md up: with the title. */}
        <Breadcrumbs items={trail} className="w-full md:hidden" />
        <div className="flex w-full max-w-[1000px] flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
          <div className="order-last flex flex-col gap-6 md:order-none lg:w-[468px]">
            <div className="flex flex-col gap-4">
              <Breadcrumbs items={trail} className="max-md:hidden" />
              <h1 className="type-h2">{productFullName(p)}</h1>
              <div className="flex flex-wrap gap-2.5">
                {[...new Set([...p.tags, p.protein, ...(p.salt ? [p.salt] : [])])].map((t, i) => (
                  <Tag key={i}>{t}</Tag>
                ))}
              </div>
              <p className="font-sans text-[18px] leading-[27px] text-black">{p.short}</p>
              <p className="font-sans-lf text-[14px] leading-[21px] text-black">
                {p.description.trim().replace(/\.?$/, '.')}
                {p.bag && ` Presentación de ${p.bag.replace(' ', '\u00a0')}.`}
              </p>
            </div>
            <div className="flex flex-col items-start gap-2.5 md:w-[438px]">
              <h2 className="font-heading text-[22px] leading-[30.8px]">Para saber más y comprar:</h2>
              <div className="flex flex-col items-start gap-2.5 md:flex-row">
                <Button asChild size="sm">
                  <a href={site.whatsapp} target="_blank" rel="noopener">
                    <IconWhatsapp className="size-4" />
                    <span>Obtener Asesoriamento</span>
                  </a>
                </Button>
                {techSheets[p.slug] ? (
                  <Button asChild variant="outline" size="sm">
                    <ScrollToLink target="ficha-tecnica">
                      <span>Ver Ficha Técnica</span>
                      <ArrowDown className={`size-4 ${LUCIDE_STROKE_SM_CLASS}`} />
                    </ScrollToLink>
                  </Button>
                ) : (
                  p.techSheet && (
                    <Button asChild variant="outline" size="sm">
                      <a href={p.techSheet} target="_blank" rel="noopener">
                        <span>Ver Ficha Técnica</span>
                        <ArrowUpRight className={`size-4 ${LUCIDE_STROKE_SM_CLASS}`} />
                      </a>
                    </Button>
                  )
                )}
              </div>
            </div>
          </div>
          <div className="w-full lg:w-[468px]">
            <Gallery images={p.images} alt={p.name} />
          </div>
        </div>
      </section>

      {techSheets[p.slug] && <TechSheetTable sheet={techSheets[p.slug]} techSheetUrl={p.techSheet} presentation={p.bulk ? 'A granel.' : p.bag && `Bolsa de ${p.bag}.`} />}

      <section id="additional" className="flex justify-center bg-[#fafafa] px-5 py-16 md:px-8 lg:px-0">
        <div className="flex w-full max-w-[1000px] flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="type-h3 md:max-lg:text-[24px] md:max-lg:leading-[33.6px]">Todas las líneas</h2>
            <p className="font-sans text-[18px] leading-[27px] lg:max-w-[500px] lg:text-[21.33px] lg:leading-[32px]">
              Alimento premium para terneros de carne y de leche.
            </p>
          </div>
          <LinesGrid />
        </div>
      </section>
    </>
  )
}
