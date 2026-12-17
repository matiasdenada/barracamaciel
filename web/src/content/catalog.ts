import { products, type LineSlug, type Product } from './products'

// /productos: line order and product order, as on the Framer site.
const order: { line: LineSlug; name: string; description: string; slugs: string[] }[] = [
  { line: 'dasein', name: 'Daseín', description: 'Alimento premium para terneros de carne y de leche.', slugs: ['dasein-16', 'dasein-18', 'dasein-21'] },
  {
    line: 'versaprot',
    name: 'Versaprot',
    description: 'Para bovinos adultos y terneros de razas de carne. Aporta proteínas, vitaminas y minerales.',
    slugs: ['versaprot-terneros', 'versaprot']
  },
  {
    line: 'henoplus',
    name: 'Henoplus',
    description: 'Para terneros de razas de carne y de leche. Formulado con fibra natural de pasturas.',
    slugs: ['henoplus-18', 'henoplus-14', 'henoplus-16']
  },
  { line: 'bovigrand', name: 'Bovigrand', description: 'Para mantenimiento y/o engorde de bovinos en general.', slugs: ['bovigrand', 'bovigrand-embarque'] },
  {
    line: 'vitalpro',
    name: 'Vitalpro',
    description: 'Para terneros de razas de carne.',
    slugs: [
      'vitalpro-14-suministro-diaro',
      'vitalpro-16-suministro-diario',
      'vitalpro-18-suministro-diario',
      'vitalpro-18-autoconsumo',
      'vitalpro-16-autoconsumo',
      'vitalpro-14-autoconsumo'
    ]
  }
]

const bySlug = new Map(products.map((p) => [p.slug, p]))

export const catalog = order.map((l) => ({
  ...l,
  products: l.slugs.map((s) => bySlug.get(s)).filter(Boolean) as Product[]
}))
