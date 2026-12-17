import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Video } from '@/components/site/video'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

export const metadata = { title: '404 - Barraca Maciel', robots: { index: false } }

const links = [
  ['Inicio', '/'],
  ['Acerca de Nosotros', '/#mision-vision-valores'],
  ['Nuestros Productos', '/productos'],
  ['Información de Contacto', '#footer']
]

export default function NotFound() {
  return (
    <section className="flex justify-center bg-white px-5 py-10 md:px-10 md:py-8 lg:px-5 lg:pt-[100px] lg:pb-[280px]">
      <div className="flex w-full max-w-[1000px] flex-col gap-16 md:flex-row md:items-center">
        <div className="flex flex-col gap-6 md:flex-1">
          <div className="flex flex-col gap-4">
            <h1 className="type-h1">404</h1>
            <h2 className="type-h3">Parece que la página que intentas acceder no se encuentra disponible.</h2>
            <p className="font-sans text-[18px] leading-[27px] lg:text-[21.33px] lg:leading-[32px]">
              Aquí hay algunos enlaces útiles que pueden ayudarte a encontrar lo que buscas:
            </p>
          </div>
          <div className="flex flex-col items-start gap-1">
            {links.map(([label, href]) => (
              <Button key={label} asChild variant="link" size="sm" className="h-[43px]">
                <Link href={href}>
                  <span>{label}</span>
                  <ArrowRight className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
                </Link>
              </Button>
            ))}
          </div>
        </div>
        <div className="h-[400px] md:h-[524px] md:flex-1 lg:h-[430px]">
          <Video name="fsLZECI2l6vtRzFi9L02XRrB90Y" />
        </div>
      </div>
    </section>
  )
}
