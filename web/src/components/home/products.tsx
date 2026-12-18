import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { LinesGrid } from '@/components/site/lines-grid'
import { OpenSearchButton } from '@/components/search/open-search-button'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

export function Products() {
  return (
    <section id="productos" className="flex justify-center bg-cream px-4 pt-[60px] pb-16 md:px-0">
      <div className="flex w-full max-w-[1000px] flex-col gap-12 md:p-10 lg:p-0">
        {/* Phones/tablet: title, text, buttons stacked. Desktop: 50/50, title + buttons left, text right. */}
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:gap-y-8">
          <h2 className="type-h2 lg:col-start-1 lg:row-start-1">Nuestros productos</h2>
          <p className="type-body -mt-2 md:max-w-[605px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:max-w-none">
            En Barraca Maciel creemos que un producción exitosa comienza con la mejor alimentación, por eso estamos
            comprometidos a elaborar productos con altos estándares de calidad. Cubrimos las necesidades nutricionales
            de cada rodeo gracias a nuestras diferentes líneas y fórmulas personalizadas.
          </p>
          <div className="flex flex-col gap-4 md:flex-row lg:col-start-1 lg:row-start-2 lg:flex-wrap lg:self-start">
            <Button asChild className="max-md:w-full">
              <Link href="/productos">
                <span>Todos los Productos</span>
                <ArrowRight className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
              </Link>
            </Button>
            <OpenSearchButton variant="outline" className="max-md:w-full">
              <Search className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
              <span>Buscar Según tus Necesidades</span>
            </OpenSearchButton>
          </div>
        </div>
        <LinesGrid />
      </div>
    </section>
  )
}
