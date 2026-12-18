import type { Metadata, Viewport } from 'next'

import './globals.css'
import { Analytics } from '@/components/site/analytics'
import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'
import { JsonLd } from '@/components/site/json-ld'
import { SearchDialog } from '@/components/search/search-dialog'
import { DEFAULT_OG_IMAGE, organizationJsonLd, SITE_URL } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche',
  description:
    'Alimentos premium para ganado vacuno de carne y leche. Empresa familiar con más de 50 años en nutrición animal en Florida, Uruguay.',
  icons: { icon: '/images/6staod5wBlKTSujsmHFx9Dt2XKs.png' },
  openGraph: { type: 'website', locale: 'es_UY', siteName: 'Barraca Maciel', images: [DEFAULT_OG_IMAGE] },
  twitter: { card: 'summary_large_image' },
  robots: { 'max-image-preview': 'large' }
}

export const viewport: Viewport = { width: 'device-width' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <JsonLd data={organizationJsonLd()} />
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
