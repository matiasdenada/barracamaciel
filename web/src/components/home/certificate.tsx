import { site } from '@/content/site'

const SEAL = '/images/0SkcwqVO4XEgCYB7iBT5onyuiyQ.webp'

export function Certificate() {
  return (
    <section className="flex justify-center bg-cream-dark px-4 py-10 md:px-16">
      <div className="flex w-full max-w-[1000px] flex-col items-center gap-8 md:flex-row lg:flex-row-reverse">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SEAL} alt="Sello de certificación MGAP" className="size-[124px] shrink-0 object-cover" loading="lazy" />
        <CertificateText />
      </div>
    </section>
  )
}

/** Same content as a card, for under the tech sheet: seal on the left from md up (on top on mobile), same corners as the sheet.
 * Always a self-contained card, also on mobile. */
export function CertificateCard() {
  return (
    <div className="flex w-full max-w-[1000px] max-md:px-5 max-md:py-10">
      <div className="flex w-full max-w-[1000px] flex-col items-center gap-6 rounded-2xl bg-cream-dark px-5 py-8 md:flex-row md:gap-8 md:p-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={SEAL} alt="Sello de certificación MGAP" className="size-[124px] shrink-0 object-cover" loading="lazy" />
        <CertificateText />
      </div>
    </div>
  )
}

function CertificateText() {
  return (
    <div className="flex flex-col gap-2">
      <p className="type-title text-balance">Barraca Maciel se encuentra certificada por el Ministerio de Ganadería, Agricultura y Pesca</p>
      <p className="type-body">
        Certificado de Habilitación e Implementación de Buenas Prácticas de Fabricación en Planta Elaboradora de
        Alimentos para Animales.{' '}
        <a href={site.certificateUrl} target="_blank" rel="noopener" className="text-[#3f3f3f] underline hover:text-[#595959]">
          Ver Certificado
        </a>
      </p>
    </div>
  )
}
