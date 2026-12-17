import { Certificate } from '@/components/home/certificate'
import { Features } from '@/components/home/features'
import { Hero } from '@/components/home/hero'
import { Plant } from '@/components/home/plant'
import { Products } from '@/components/home/products'
import { Reviews } from '@/components/home/reviews'

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Certificate />
      <Features />
      <Reviews />
      <Plant />
    </>
  )
}
