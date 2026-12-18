import { Search } from 'lucide-react'

import { CatalogView } from '@/components/products/catalog-view'
import { OpenSearchButton } from '@/components/search/open-search-button'
import { JsonLd } from '@/components/site/json-ld'
import { catalog } from '@/content/catalog'
import { breadcrumbJsonLd, pageMetadata, productListJsonLd } from '@/lib/seo'
import { LUCIDE_STROKE_MD_CLASS, LUCIDE_STROKE_SM_CLASS } from '@/utils/lucideIconStrokeClass'

export const metadata = pageMetadata({
  title: 'Productos - Alimentos para Terneros y Bovinos | Barraca Maciel',
  description:
    'Cinco líneas de alimento para ganado vacuno: Daseín, Versaprot, Henoplus, Bovigrand y Vitalpro. Para terneros, recría, engorde y tambo, y fórmulas a medida.',
  path: '/productos'
})

export default function ProductosPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Inicio', path: '/' },
            { name: 'Productos', path: '/productos' }
          ]),
          productListJsonLd()
        ]}
      />
      {/* Banner: as tall as the window allows minus 230px (header + a peek of the next section),
          never taller than the image's proportion, never shorter than 240/360px. The image is
          never cropped: it's centered with a safe margin on its own beige. */}
      <section className="@container-[size] relative h-[max(min(55.56vw,240px),min(55.56vw,calc(100svh-230px)))] overflow-hidden bg-sand md:h-[max(min(43.67vw,360px),min(43.67vw,calc(100svh-230px)))]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/50RFm2CNAt9jayag5s7VLZLJQp4.webp"
          alt="Productos Barraca Maciel"
          className="absolute top-1/2 left-1/2 h-auto w-[min(100cqw,calc((100cqh-2*clamp(12px,9cqh,54px))*2.9814))] max-w-none -translate-x-1/2 -translate-y-[52.93%]"
        />
      </section>

      <section className="flex justify-center bg-white px-5 pt-14 pb-6 md:px-8 md:pb-8 lg:px-[50px] lg:pt-16">
        <div className="flex w-full max-w-[1000px] flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <h1 className="type-h2 flex-1">Nuestros productos</h1>
              <OpenSearchButton
                variant="outline"
                emphasis="low"
                aria-label="Buscar Según tus Necesidades"
                className="w-[45px] px-0 md:hidden"
              >
                <Search className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
              </OpenSearchButton>
            </div>
          </div>
          <p className="font-sans text-[18px] leading-[27px] md:max-w-[660px] lg:text-[21.33px] lg:leading-[32px]">
            En Barraca Maciel creemos que una producción exitosa comienza con la mejor alimentación, por eso estamos
            comprometidos a elaborar productos con los más altos estándares. Cubrimos las necesidades nutricionales de
            cada establecimiento gracias a nuestras líneas específicas y, además, fórmulas creadas a medida.
          </p>
        </div>
      </section>

      <CatalogView
        catalog={catalog}
        search={
          <OpenSearchButton variant="outline" emphasis="low" size="sm">
            <Search className={`size-4 ${LUCIDE_STROKE_SM_CLASS}`} />
            <span>Buscar Según tus Necesidades</span>
          </OpenSearchButton>
        }
      />
    </>
  )
}
