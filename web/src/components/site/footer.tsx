import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { IconFacebook, IconInstagram } from '@/components/icons/brand'
import { ContactForm } from '@/components/site/contact-form'
import { site } from '@/content/site'

const heading = 'font-heading-lf text-[18px] leading-[27px] text-black lg:text-[21.33px] lg:leading-[31.995px]'

export function Footer() {
  return (
    <footer id="footer" className="bg-mint">
      <div className="mx-auto flex flex-col items-center gap-12 px-5 py-16 md:p-8 lg:gap-[60px] lg:p-16">
        <div className="flex w-full max-w-[1000px] flex-col gap-16 md:flex-row md:items-center md:justify-between md:gap-0">
          <Link href="/" aria-label="Barraca Maciel, inicio" className="mx-auto block md:mx-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/logo-wordmark.svg"
              alt="Barraca Maciel"
              className="h-[124px] w-[156px] md:h-[105px] md:w-[132px] lg:h-[132px] lg:w-[167px]"
            />
          </Link>
          <h3 className="font-heading text-[28px] leading-[39.2px] md:w-[421px] md:text-[24px] md:leading-[33.6px] lg:w-[450px] lg:text-[28px] lg:leading-[39.2px]">
            Una producción exitosa comienza con Barraca Maciel.
          </h3>
        </div>

        <div className="h-px w-full max-w-[1000px] bg-ink/15" />

        <div className="flex w-full max-w-[1000px] flex-col gap-8 md:gap-14 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex w-full flex-col gap-8 lg:w-[460px]">
            <h2 className="font-heading-lf text-[32px] leading-[41.6px] lg:text-[47px] lg:leading-[61.1px]">
              Contáctanos
            </h2>
            <ContactForm />
          </div>

          <div className="w-full lg:w-[460px] lg:self-stretch">
            <div className="flex flex-col gap-6 md:grid md:grid-cols-6 md:items-start md:gap-6 lg:grid-cols-3 lg:gap-4">
              <Info title="Email" className="md:col-span-2 lg:order-2 lg:col-span-2">
                <Button asChild variant="link" className="h-[45px]">
                  <a href={`mailto:${site.email}`}>
                    <span>{site.email}</span>
                  </a>
                </Button>
              </Info>
              <Info title="Teléfono" className="md:col-span-2 lg:order-1 lg:col-span-1">
                <Button asChild variant="link">
                  <a href={site.phoneFooter.href}>
                    <span>{site.phoneFooter.label}</span>
                  </a>
                </Button>
              </Info>
              <Info title="Dirección" className="max-md:order-1 md:order-4 md:col-span-2 lg:order-4 lg:col-span-2">
                {/* Same link button as phone and email; two lines, so height and wrapping are freed up */}
                <Button
                  asChild
                  variant="link"
                  className="h-auto flex-col items-start gap-0 py-0 text-left whitespace-normal"
                >
                  <a href={site.mapsUrl} target="_blank" rel="noopener">
                    <span>{site.address[0]}</span>
                    <span>{site.address[1]}</span>
                  </a>
                </Button>
              </Info>
              <Info title="Social" className="max-md:order-2 md:order-3 md:col-span-2 lg:order-3 lg:col-span-1">
                <div className="flex gap-4">
                  <Button asChild variant="link" size="sm" className="h-[41px] w-4">
                    <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                      <IconInstagram className="-mx-0.5 size-5" />
                    </a>
                  </Button>
                  <Button asChild variant="link" size="sm" className="h-[41px] w-4">
                    <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook">
                      <IconFacebook className="-mx-0.5 size-5" />
                    </a>
                  </Button>
                </div>
              </Info>
              <Info title="Secciones" className="max-md:order-3 md:order-5 md:col-span-2 lg:order-5 lg:col-span-1">
                <nav className="flex flex-col">
                  {[
                    ['Inicio', '/'],
                    ['Productos', '/productos'],
                    ['Testimonios', '/#testimonios'],
                    ['Nuestra Planta', '/#nuestra-planta']
                  ].map(([label, href]) => (
                    <Button key={href} asChild variant="link" className="self-start">
                      <Link href={href}>
                        <span>{label}</span>
                      </Link>
                    </Button>
                  ))}
                </nav>
              </Info>
            </div>
          </div>
        </div>

        <div className="h-px w-full max-w-[1000px] bg-ink/15" />

        <p className="py-2 text-center font-sans-lf text-[18px] leading-[27px]">
          Barraca Maciel © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}

function Info({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col items-start gap-2 ${className ?? ''}`}>
      <p className={heading}>{title}</p>
      {children}
    </div>
  )
}
