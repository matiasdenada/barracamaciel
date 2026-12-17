import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { IconWhatsapp } from '@/components/icons/brand'
import { Video } from '@/components/site/video'
import { site } from '@/content/site'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

export function Hero() {
  return (
    <section id="inicio" className="flex justify-center bg-white px-4 pt-8 pb-[60px] md:px-10 md:pt-9 md:pb-16 lg:px-[100px]">
      <div className="animate-hero-in flex w-full max-w-[1000px] flex-col gap-14 lg:h-[524px] lg:flex-row lg:items-center">
        <div className="flex flex-col gap-6 lg:flex-1">
          <div className="flex flex-col gap-4">
            <p className="type-eyebrow">Barraca Maciel</p>
            <h1 className="type-h1">Alimentos diseñados para una producción ganadera exitosa</h1>
          </div>
          <p className="type-body">
            Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos
            raciones de alta calidad para ganado vacuno de carne y lechero, con seriedad y compromiso por la
            excelencia.
          </p>
          <div className="flex flex-col gap-4 md:flex-row">
            <Button asChild className="max-md:w-full">
              <a href={site.whatsapp} target="_blank" rel="noopener">
                <IconWhatsapp className="size-5" />
                <span>Contáctanos</span>
              </a>
            </Button>
            <Button asChild variant="outline" className="max-md:w-full">
              <Link href="/productos">
                <span>Ver Nuestros Productos</span>
                <ArrowRight className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
              </Link>
            </Button>
          </div>
        </div>
        <div className="h-[524px] md:h-[600px] lg:h-full lg:flex-1">
          <Video name="fsSA13BhwKwbKBE3cWT39klZ0" priority />
        </div>
      </div>
    </section>
  )
}
