const reviews = [
  {
    title: 'Aumento en la producción de carne',
    quote:
      '"Nos encanta trabajar con Barraca Maciel por la calidad del producto y la facilidad para modificar las dietas. Además, la logística de entrega es excelente aún cuando tenemos cambios de último momento. Esto nos ha permitido mantener indicadores reproductivos y aumentar la producción de carne."',
    name: 'Juan',
    role: 'Administrador de empresa dedicada a la cría de ganado vacuno.'
  },
  {
    title: 'Vocación para resolver problemas',
    quote:
      '"Barraca Maciel se adapta muy bien a nuestro trabajo gracias a su gran flexibilidad en los pedidos y su vocación por resolver problemas. Los recomiendo porque siempre cumplen en tiempo y forma."',
    name: 'Felipe',
    role: 'Productor Rural.'
  },
  {
    title: 'Calidad humana y eficiencia',
    quote:
      '"Destaco la calidad humana y la eficiencia de su servicio. Gracias Barraca Maciel por acompañarnos hace tantos años, incluso en los momentos no tan buenos."',
    name: 'Inés',
    role: 'Propietaria y administradora de tambo.'
  }
]

function Star() {
  return (
    <svg viewBox="0 0 40 40" className="size-5 text-ink" aria-hidden="true">
      <path
        fill="currentColor"
        d="M 18.097 2.289 C 18.693 0.441 21.307 0.441 21.903 2.289 L 25.136 12.312 C 25.403 13.14 26.174 13.7 27.044 13.698 L 37.575 13.675 C 39.517 13.671 40.325 16.158 38.751 17.296 L 30.218 23.467 C 29.513 23.977 29.219 24.884 29.489 25.71 L 32.765 35.719 C 33.37 37.565 31.254 39.101 29.686 37.957 L 21.179 31.748 C 20.477 31.235 19.523 31.235 18.821 31.748 L 10.314 37.957 C 8.746 39.101 6.63 37.565 7.235 35.719 L 10.511 25.71 C 10.781 24.884 10.487 23.977 9.782 23.467 L 1.249 17.296 C -0.325 16.158 0.483 13.671 2.425 13.675 L 12.956 13.698 C 13.826 13.7 14.597 13.14 14.864 12.312 Z"
      />
    </svg>
  )
}

export function Reviews() {
  return (
    <section id="testimonios" className="flex flex-col items-center gap-16 bg-cream px-5 py-[60px] md:py-20 lg:px-0 lg:py-16">
      <h2 className="type-h2 w-full max-w-[620px] text-center">Lo que opinan nuestros clientes</h2>
      <div className="flex w-full max-w-[960px] flex-col gap-6 lg:max-w-[1000px] lg:flex-row">
        {reviews.map((r, idx) => (
          <figure key={r.name} className="flex flex-col justify-between gap-10 rounded-3xl bg-white/68 p-6 lg:flex-1">
            <div className="flex flex-col gap-6">
              <div className={idx === 0 ? 'flex gap-1 md:max-lg:hidden' : 'flex gap-1'} aria-label="5 estrellas">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <h3 className="font-heading text-[24px] leading-[31.2px]">{r.title}</h3>
              <blockquote className="font-sans text-[16px] leading-[25.6px] text-black">{r.quote}</blockquote>
            </div>
            <figcaption>
              <p className="font-heading text-[18px] leading-[25.2px] md:max-lg:text-[24px] md:max-lg:leading-[33.6px]">{r.name}</p>
              <p className="type-body text-[#3f3f3f]">{r.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
