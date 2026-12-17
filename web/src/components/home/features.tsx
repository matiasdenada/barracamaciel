const items = [
  { title: 'Misión', icon: '/brand/icon-mision.svg', text: 'Potenciar la producción de establecimientos ganaderos con alimentos de calidad.' },
  { title: 'Visión', icon: '/brand/icon-vision.svg', text: 'Innovar en el diseño y la implementación de sistemas de producción y logística más amigables para el entorno.' },
  { title: 'Valores', icon: '/brand/icon-valores.svg', text: 'Innovación, Sostenibildidad, Compromiso y Calidad de Servicios.' }
]

export function Features() {
  return (
    <section id="mision-vision-valores" className="flex scroll-mt-20 flex-col items-center bg-mint px-5 py-[60px] md:py-20 lg:px-0 lg:py-16">
      <div className="flex w-full flex-col items-center gap-14 md:gap-16">
        <h2 className="type-h2 text-center">Misión, Visión y Valores</h2>
        <div className="flex flex-col items-center gap-4 md:grid md:w-full md:max-w-[960px] md:grid-cols-2 md:items-start md:gap-6 lg:flex lg:max-w-none lg:flex-row lg:justify-center lg:gap-4">
          {items.map((it) => (
            <div key={it.title} className="flex w-[332px] flex-col items-center gap-10 p-4">
              <div className="flex size-[100px] items-center justify-center rounded-full bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.icon} alt="" className="size-12" />
              </div>
              <div className="flex flex-col gap-3 text-center">
                <p className="type-title">{it.title}</p>
                <p className="type-body">{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
