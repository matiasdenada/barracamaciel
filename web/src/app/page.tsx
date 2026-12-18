import { JsonLd } from '@/components/site/json-ld'
import { pageMetadata, websiteJsonLd } from '@/lib/seo'
import { Certificate } from '@/components/home/certificate'
import { Features } from '@/components/home/features'
import { Hero } from '@/components/home/hero'
import { Plant } from '@/components/home/plant'
import { Products } from '@/components/home/products'
import { Reviews } from '@/components/home/reviews'

export const metadata = pageMetadata({
  title: 'Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche',
  description:
    'Alimentos para una producción ganadera exitosa. Empresa familiar con más de 50 años en nutrición animal: raciones para ganado vacuno de carne y leche.',
  path: '/'
})

export default function Home() {
  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <Hero />
      <Products />
      <Certificate />
      <Features />
      <Reviews />
      <Plant />
    </>
  )
}
