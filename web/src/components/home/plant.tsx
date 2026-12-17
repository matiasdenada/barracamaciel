import { Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { IconWhatsapp } from '@/components/icons/brand'
import { Video } from '@/components/site/video'
import { site } from '@/content/site'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

export function Plant() {
  return (
    <section
      id="nuestra-planta"
      className="flex flex-col items-center gap-8 bg-white px-4 pt-10 pb-[60px] md:px-10 md:py-20 lg:px-[100px]"
    >
      <div className="flex w-full max-w-[1000px] flex-col gap-14 lg:h-[480px] lg:flex-row-reverse lg:items-center">
        <div className="flex flex-col gap-6 lg:flex-1">
          <h2 className="type-h2">Nuestra planta de producción</h2>
          <p className="type-body md:hidden lg:block">
            Ubicada a las orillas del Río Santa lucía, es donde ocurre nuestro proceso productivo. Transformamos materia
            prima en alimento, con un estricto control de calidad en cada etapa. Combinamos buenas prácticas
            ambientales, innovación y automatización para cumplir con plazos y brindar un producto de calidad.
          </p>
          <p className="type-body hidden md:block lg:hidden">
            Ubicada en las orillas del Río Santa Lucía, en el departamento de Florida, es donde ocurre nuestro proceso
            productivo. Transformamos materia prima en alimento, con un estricto control de calidad en cada etapa.
            Combinamos buenas prácticas ambientales, innovación y automatización para cumplir con plazos y brindar un
            producto de calidad.
          </p>
          <div className="flex flex-col gap-4 md:flex-row">
            <Button asChild className="max-md:w-full">
              <a href={site.whatsapp} target="_blank" rel="noopener">
                <IconWhatsapp className="size-5" />
                <span>Chatea con Nosotros</span>
              </a>
            </Button>
            <Button asChild variant="outline" className="max-md:h-[50px] max-md:w-full lg:hidden">
              <a href={site.phone}>
                <Phone className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
                <span>Llamanos</span>
              </a>
            </Button>
          </div>
        </div>
        <div className="h-[524px] md:h-[600px] lg:h-full lg:flex-1">
          <Video name="fsIqKdTJCTpg3iLauNgq51kZ0o" />
        </div>
      </div>
      <div className="flex w-full max-w-[1000px] flex-col gap-8 md:flex-row">
        {['fsHD43JPafytO4hXQweJt2eNlhE', 'fsTgsRy7tRIYP6ZxO4EwHdTN0', 'fsnUJdksAlAeBYSAm8jLUNoDi8'].map((v) => (
          <div key={v} className="h-[524px] md:h-[507px] md:flex-1 lg:h-[424px]">
            <Video name={v} />
          </div>
        ))}
      </div>
    </section>
  )
}
