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

/** Under the tech sheet: same background as the sheet. Mobile: full width, joined to it, divider below.
 * From md up: a card with the sheet's corners and the seal on the left. */
export function CertificateCard() {
  return (
    <div className="flex w-full max-w-[1000px] flex-col items-center gap-8 border-ink/15 bg-cream px-5 py-10 max-md:border-b md:flex-row md:rounded-2xl md:p-8 lg:gap-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={SEAL} alt="Sello de certificación MGAP" className="size-[124px] shrink-0 object-cover lg:size-[104px]" loading="lazy" />
      <CertificateText titleClassName="font-sans-lf" bodyClassName="text-black/60 max-md:text-[14px] max-md:leading-[21px]" />
    </div>
  )
}

function CertificateText({ titleClassName = '', bodyClassName = '' }: { titleClassName?: string; bodyClassName?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className={`type-title ${titleClassName}`}>Barraca Maciel se encuentra certificada por el Ministerio de Ganadería, Agricultura y Pesca</p>
      <p className={`type-body ${bodyClassName}`}>
        Certificado de Habilitación e Implementación de Buenas Prácticas de Fabricación en Planta Elaboradora de
        Alimentos para Animales.{' '}
        <a href={site.certificateUrl} target="_blank" rel="noopener" className="text-[#3f3f3f] underline hover:text-[#595959]">
          Ver Certificado
        </a>
      </p>
    </div>
  )
}
