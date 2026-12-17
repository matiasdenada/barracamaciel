import type { Metadata } from 'next'
import { Search } from 'lucide-react'
import { Fragment } from 'react'

import { CustomFormulaCard } from '@/components/site/lines-grid'
import { ProductCard } from '@/components/products/product-card'
import { OpenSearchButton } from '@/components/search/open-search-button'
import { catalog } from '@/content/catalog'
import { cn } from '@/lib/utils'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

export const metadata: Metadata = {
  title: 'Productos - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche',
  alternates: { canonical: '/productos' }
}

export default function ProductosPage() {
  return (
    <>
      <section className="relative aspect-[390/217] overflow-hidden bg-sand md:aspect-[1440/629]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/50RFm2CNAt9jayag5s7VLZLJQp4.webp"
          alt="Productos Barraca Maciel"
          className="absolute top-[3.2%] left-0 h-auto w-full md:top-[-9.5%]"
        />
      </section>

      <section className="flex justify-center bg-white px-5 pt-14 pb-6 md:px-8 md:pb-14 lg:px-[50px] lg:pt-16">
        <div className="flex w-full max-w-[1000px] flex-col gap-8">
          <div className="flex items-center gap-2.5">
            <h1 className="type-h2 flex-1">Nuestros productos</h1>
            <OpenSearchButton
              variant="outline"
              size="icon"
              aria-label="Buscar productos"
              className="size-11 inset-ring-[rgba(33,33,33,0.22)] hover:inset-ring-[rgba(33,33,33,0.22)]"
            >
              <Search className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
            </OpenSearchButton>
          </div>
          <p className="font-sans text-[18px] leading-[27px] md:max-w-[660px] lg:text-[21.33px] lg:leading-[32px]">
            En Barraca Maciel creemos que una producción exitosa comienza con la mejor alimentación, por eso estamos
            comprometidos a elaborar productos con los más altos estándares. Cubrimos las necesidades nutricionales de
            cada establecimiento gracias a nuestras líneas específicas y, además, fórmulas creadas a medida.
          </p>
        </div>
      </section>

      {catalog.map((line, i) => (
        <Fragment key={line.line}>
          {i > 0 && (
            <div className="px-5 md:px-8 lg:px-0">
              <div className="mx-auto h-px max-w-[1000px] bg-[#e0e0e0]" />
            </div>
          )}
          <section
            id={`${line.line}-linea`}
            className={cn(
              'flex scroll-mt-20 justify-center bg-white px-5 py-10 md:px-8 md:py-14 lg:px-[50px] lg:py-10',
              line.line === 'vitalpro' && 'lg:pb-[88px]'
            )}
          >
            <div className="flex w-full max-w-[1000px] flex-col gap-8 md:gap-10">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <h2 className="type-h3 md:max-lg:text-[24px] md:max-lg:leading-[33.6px]">{line.name}</h2>
                  <p className="font-sans text-[18px] leading-[27px] md:max-w-[460px] lg:max-w-[500px] lg:text-[21.33px] lg:leading-[32px]">
                    {line.description}
                  </p>
                </div>
                <div className="flex flex-col gap-10 md:grid md:grid-cols-2 md:gap-14 lg:grid-cols-3">
                  {line.products.map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
              </div>
              {line.line === 'vitalpro' && <CustomFormulaCard />}
            </div>
          </section>
        </Fragment>
      ))}
    </>
  )
}
