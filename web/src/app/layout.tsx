import type { Metadata, Viewport } from 'next'

import './globals.css'
import { Analytics } from '@/components/site/analytics'
import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'
import { SearchDialog } from '@/components/search/search-dialog'

const description =
  'Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal. Producimos raciones de alta calidad para ganado vacuno, de carne y lechero.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.barracamaciel.com'),
  title: 'Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche',
  description,
  icons: { icon: '/images/6staod5wBlKTSujsmHFx9Dt2XKs.png' },
  openGraph: {
    type: 'website',
    title: 'Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche',
    description,
    images: ['/images/h5M6HNWwz23ZLAUY0jADFb8sds.jpg']
  },
  twitter: { card: 'summary_large_image' },
  robots: { 'max-image-preview': 'large' }
}

export const viewport: Viewport = { width: 'device-width' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K34SFM2Q"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Header />
        <main>{children}</main>
        <Footer />
        <SearchDialog />
        <Analytics />
      </body>
    </html>
  )
}
