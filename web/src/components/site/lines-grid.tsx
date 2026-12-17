import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { IconWhatsapp } from '@/components/icons/brand'
import { lineHref, lines } from '@/content/lines'
import { site } from '@/content/site'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

// The five product lines (home "Nuestros productos" and product pages "Todas las líneas"),
// followed by the custom-formula card.
export function LinesGrid() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-10 md:grid md:grid-cols-3 md:items-start md:gap-10">
        {lines.map((l) => (
          <div key={l.slug} className="flex flex-col items-start gap-1">
            <Link href={lineHref(l.slug)} className="flex w-full flex-col gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.image} alt={l.name} className="h-[243px] w-full rounded-3xl object-cover" loading="lazy" />
              <div className="flex flex-col">
                <p className="type-title">{l.name}</p>
                <p className="type-body text-[#535353]">{l.description}</p>
              </div>
            </Link>
            <Button asChild variant="link" size="sm" className="h-10">
              <Link href={lineHref(l.slug)}>
                <span>Ver Línea</span>
                <ArrowRight className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
              </Link>
            </Button>
          </div>
        ))}
      </div>
      <CustomFormulaCard />
    </div>
  )
}

export function CustomFormulaCard() {
  return (
    <div className="flex flex-col items-start gap-8 rounded-3xl bg-white p-8 inset-ring inset-ring-sage md:flex-row md:items-center md:justify-end">
      <div className="flex flex-col gap-8 md:flex-1 md:flex-row md:items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/OP3rFusQRsXrrigWk0eRhMxBk8.webp" alt="" className="size-[107px] shrink-0 rounded-[18px] object-cover" loading="lazy" />
        <div className="flex flex-col gap-1">
          <h3 className="type-h3 md:max-lg:text-[24px] md:max-lg:leading-[33.6px]">¿Necesitas productos personalizados?</h3>
          <p className="type-body text-black">Desarrollamos tu propia fórmula a medida con nuestro equipo técnico.</p>
        </div>
      </div>
      <Button asChild className="max-md:w-full">
        <a href={site.whatsapp} target="_blank" rel="noopener">
          <IconWhatsapp className="size-5" />
          <span>Consultanos</span>
        </a>
      </Button>
    </div>
  )
}
