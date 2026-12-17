import { site } from '@/content/site'

export function Certificate() {
  return (
    <section className="flex justify-center bg-cream-dark px-4 py-10 md:px-16">
      <div className="flex w-full max-w-[1000px] flex-col items-center gap-8 md:flex-row lg:flex-row-reverse">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/0SkcwqVO4XEgCYB7iBT5onyuiyQ.webp" alt="Sello de certificación MGAP" className="size-[124px] shrink-0 object-cover" loading="lazy" />
        <div className="flex flex-col gap-2">
          <p className="type-title">Barraca Maciel se encuentra certificada por el Ministerio de Ganadería, Agricultura y Pesca</p>
          <p className="type-body">
            Certificado de Habilitación e Implementación de Buenas Practicas de Fabricación en Planta Elaboradora de
            Alimentos para Animales.{' '}
            <a href={site.certificateUrl} target="_blank" rel="noopener" className="text-[#3f3f3f] underline hover:text-[#595959]">
              Ver Certificado
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
