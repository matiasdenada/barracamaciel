// Data transcribed verbatim from each product's technical sheet (ficha técnica, Drive PDFs).
// Nothing here is invented: if a sheet doesn't list a field, it is left out.
// Left out on purpose, at the owner's request: técnico responsable.

export type TechSheet = {
  type: string
  species: string
  use: string
  dose?: string
  purpose: string
  registration: string
  processes: string
  ingredients: string
  groups?: [string, string][]
  minerals?: string
  premix?: string
  storage?: string
  shelfLife: string
  medicated: boolean
  composition: [string, string][]
  other: [string, string][]
}

const PROCESSES = 'Mezclado, molido y/o pelleteado.'
const STORAGE =
  'Conservar a temperatura ambiente, en lugar fresco y seco, al resguardo de la luz solar directa con los envases cerrados.'
const SHELF = '60 días.'
const CACO3_SALT = 'Carbonato de calcio, sal (NaCl).'
const STARTER = 'Vit/Min/AA Nutex Bovinos Starter 2.5.'
const ENGORDE = 'Vit/Min/AA Nutex Engorde.'
const EMBARQUE = 'Vit/Min/AA Nutex Embarque.'

const BASE_ING =
  'Maíz, sorgo, trigo, cebada, arroz, soja, cáscara de soja, afrechillo de trigo, afrechillo de arroz, melaza, harina de girasol, harina de canola, harina de soja, brotes de malta, subproducto de malta, pellet de algodón'

const MYCO: [string, string][] = [
  ['DON carne', '5 ppm'],
  ['DON leche', '2 ppm'],
  ['AFLA', '20 ppb'],
  ['Zearalenona', '250 ppb']
]
const monensina = (v: string): [string, string] => ['Monensina (se incluye como coccidiostato)', v]

const comp = (rows: Record<string, string>): [string, string][] => Object.entries(rows)

// Daseín 16/18/21 share everything except dose, purpose, registration and protein.
const dasein = (o: { dose: string; from: string; reg: string; protein: string }): TechSheet => ({
  type: 'Alimento balanceado.',
  species: 'Bovinos.',
  use: 'Suplementación.',
  dose: o.dose,
  purpose: `Vacunos en crecimiento (desde ${o.from} de peso vivo).`,
  registration: o.reg,
  processes: PROCESSES,
  ingredients: `${BASE_ING}, ddgs.`,
  minerals: CACO3_SALT,
  premix: STARTER,
  storage: STORAGE,
  shelfLife: SHELF,
  medicated: true,
  composition: comp({
    'Mínimo de proteína (NxF)': o.protein,
    'Mínimo de extracto etéreo': '3,47%',
    'Máximo de fibra cruda': '6,93%',
    'Máximo de cenizas': '6%',
    'Máximo de cenizas insolubles en HCl': '2%',
    'Máximo de cloruro de sodio': '0,69%',
    'Mínimo y máximo de calcio': '0,8 – 0,9%',
    'Mínimo y máximo de fósforo': '0,46 – 0,58%',
    'Máximo de humedad': '13%',
    'Máximo de cornezuelo': '0,003%'
  }),
  other: [...MYCO, monensina('50 mg/kg')]
})

// Henoplus 14/16/18
const henoplus = (o: {
  dose: string
  from: string
  reg: string
  protein: string
  premix: string
  monensina: string
}): TechSheet => ({
  type: 'Alimento balanceado.',
  species: 'Bovinos.',
  use: 'Suplementación.',
  dose: o.dose,
  purpose: `Vacunos en crecimiento (desde ${o.from} de peso vivo).`,
  registration: o.reg,
  processes: PROCESSES,
  ingredients: `${BASE_ING}, fibra vegetal de trigo, alfalfa, ddgs.`,
  minerals: CACO3_SALT,
  premix: o.premix,
  storage: STORAGE,
  shelfLife: SHELF,
  medicated: true,
  composition: comp({
    'Mínimo de proteína (NxF)': o.protein,
    'Mínimo de extracto etéreo': '3,5%',
    'Máximo de cenizas': '8%',
    'Máximo de cenizas insolubles en HCl': '2%',
    'Máximo de cloruro de sodio': '0,69%',
    'Mínimo y máximo de calcio': '0,75 – 1,0%',
    'Mínimo y máximo de fósforo': '0,36 – 0,55%',
    'Máximo de humedad': '13%',
    'Máximo de cornezuelo': '0,003%'
  }),
  other: [...MYCO, monensina(o.monensina)]
})

// Vitalpro: Autoconsumo (salt-limited intake) vs Suministro Diario
const vitalpro = (o: {
  auto: boolean
  from: string
  reg: string
  protein: string
  premix: string
  ash: string
  calcium: string
  monensina: string
}): TechSheet => ({
  type: o.auto ? 'Alimento balanceado con consumo limitado por sal.' : 'Alimento balanceado.',
  species: 'Bovinos.',
  use: 'Suplementación.',
  dose: o.auto ? '0,8 al 1,5 % del peso vivo en base seca.' : '0,5 al 1,5 % del peso vivo en base seca.',
  purpose: `Vacunos en crecimiento (desde ${o.from} de peso vivo).`,
  registration: o.reg,
  processes: PROCESSES,
  ingredients: o.auto ? `${BASE_ING}, sal, ddgs.` : `${BASE_ING}, ddgs.`,
  minerals: CACO3_SALT,
  premix: o.premix,
  storage: STORAGE,
  shelfLife: SHELF,
  medicated: true,
  composition: comp({
    'Mínimo de proteína (NxF)': o.protein,
    'Mínimo de extracto etéreo': '3,5%',
    'Máximo de cenizas': o.ash,
    'Máximo de cenizas insolubles en HCl': '2%',
    'Máximo de cloruro de sodio': o.auto ? '12%' : '0,69%',
    'Mínimo y máximo de calcio': o.calcium,
    'Mínimo y máximo de fósforo': '0,36 – 0,55%',
    'Máximo de humedad': '13%',
    'Máximo de cornezuelo': '0,003%'
  }),
  other: [...MYCO, monensina(o.monensina)]
})

/** "Vencimiento Registro" of each product, as printed on its sheet. Update when a registration is renewed. */
export const registrationExpiry: Record<string, string> = {
  'dasein-16': '16/11/2026',
  'dasein-18': '16/11/2026',
  'dasein-21': '16/11/2026',
  versaprot: '20/06/2028',
  'versaprot-terneros': '26/12/2029',
  bovigrand: '09/01/2030',
  'bovigrand-embarque': '16/01/2030',
  'henoplus-14': '27/01/2030',
  'henoplus-16': '17/01/2030',
  'henoplus-18': '20/01/2030',
  'vitalpro-14-autoconsumo': '20/01/2030',
  'vitalpro-14-suministro-diaro': '20/01/2030',
  'vitalpro-16-autoconsumo': '20/01/2030',
  'vitalpro-16-suministro-diario': '20/01/2030',
  'vitalpro-18-autoconsumo': '20/01/2030',
  'vitalpro-18-suministro-diario': '20/01/2030'
}

/** Registration of each premix (núcleo), as printed on the sheets. Update when renewed. */
export const premixRegistration: Record<string, { number: string; expiry: string }> = {
  [STARTER]: { number: '184440', expiry: '18/08/2026' },
  [ENGORDE]: { number: '184381', expiry: '26/07/2026' },
  [EMBARQUE]: { number: '184532', expiry: '05/10/2026' }
}

/** "Elaborado por" block of the sheets. */
export const manufacturer: [string, string][] = [
  ['Empresa', 'Barraca Maciel S.R.L.'],
  ['Dirección', 'Camino a la Rural S/N, Florida, Uruguay'],
  ['Teléfonos', '4352-8643, 4352-2437']
]

export const techSheets: Record<string, TechSheet> = {
  'dasein-16': dasein({
    dose: '0,5 a 1,2 % del peso vivo en base seca.',
    from: '120 kg',
    reg: '15260',
    protein: '16%'
  }),
  'dasein-18': dasein({ dose: '0,5 a 1,5 % del peso vivo en base seca.', from: '90 kg', reg: '15259', protein: '18%' }),
  'dasein-21': dasein({ dose: '0,5 a 1,5 % del peso vivo en base seca.', from: '65 kg', reg: '15261', protein: '21%' }),

  versaprot: {
    type: 'Concentrado proteico.',
    species: 'Bovinos.',
    use: 'Suplementación.',
    dose: '0,5 al 0,7 % del peso vivo en base seca.',
    purpose: 'Vacunos en crecimiento y terminación.',
    registration: '16463',
    processes: PROCESSES,
    ingredients:
      'Maíz, sorgo, trigo, cebada, arroz, soja, cáscara de soja, afrechillo de trigo, afrechillo de arroz, harina de girasol, harina de canola, harina de soja, brotes de malta, subproducto de malta, pellet de algodón.',
    premix: ENGORDE,
    storage: STORAGE,
    shelfLife: SHELF,
    medicated: true,
    composition: comp({
      'Mínimo de proteína (NxF)': '40%',
      'Mínimo de extracto etéreo': '3,3%',
      'Máximo de cenizas': '18%',
      'Máximo de cenizas insolubles en HCl': '2%',
      'Máximo de cloruro de sodio': '3,3%',
      'Mínimo y máximo de calcio': '3,3 – 3,85%',
      'Mínimo y máximo de fósforo': '0,56 – 0,9%',
      'Máximo de humedad': '13%',
      'Máximo de cornezuelo': '0,0033%'
    }),
    other: [...MYCO, monensina('196 mg/kg')]
  },

  'versaprot-terneros': {
    type: 'Alimento balanceado.',
    species: 'Bovinos.',
    use: 'Suplementación en la modalidad de autoconsumo.',
    purpose: 'Vacunos en crecimiento y mantenimiento.',
    registration: '187049',
    processes: PROCESSES,
    ingredients:
      'Maíz, sorgo, trigo, cebada, arroz, soja, cáscara de soja, afrechillo de trigo, afrechillo de arroz, harina de girasol, harina de canola, harina de soja, brotes de malta, subproducto de malta, pellet de algodón, ddgs, urea, sal.',
    premix: ENGORDE,
    storage: STORAGE,
    shelfLife: SHELF,
    medicated: true,
    composition: comp({
      'Mínimo de proteína (NxF)': '35%',
      'Mínimo de extracto etéreo': '2,3%',
      'Máximo de minerales totales': '36%',
      'Máximo de cenizas insolubles en HCl': '2%',
      'Máximo de cloruro de sodio': '20%',
      'Mínimo y máximo de calcio': '3,0 – 3,85%',
      'Mínimo y máximo de fósforo': '0,5 – 0,8%',
      'Máximo de humedad': '13%',
      'Máximo de cornezuelo': '0,0033%'
    }),
    other: [['DON carne', '5 ppm'], ['DON leche', '2 ppm'], ['AFLA', '20 ppb'], monensina('175 mg/kg')]
  },

  bovigrand: {
    type: 'Alimento complementario.',
    species: 'Bovinos en general.',
    use: 'Suplementación.',
    dose: '0,5 al 1,5 % del peso vivo en base seca.',
    purpose: 'Producción, recría, terminación.',
    registration: '6057',
    processes: PROCESSES,
    ingredients: `${BASE_ING}.`,
    groups: [
      ['Mínimo de concentrados proteicos', '15%'],
      ['Mínimo de granos', '55%'],
      ['Máximo de subproductos de molinería', '30%']
    ],
    minerals: 'Carbonato de calcio, sal (NaCl) y/o urea.',
    storage: STORAGE,
    shelfLife: SHELF,
    medicated: false,
    composition: comp({
      'Mínimo de proteína (NxF)': '12,50%',
      'Mínimo de extracto etéreo': '3,23%',
      'Máximo de fibra cruda': '10,4%',
      'Máximo de cenizas': '8%',
      'Máximo de cenizas insolubles en HCl': '2%',
      'Máximo de cloruro de sodio': '12%',
      'Mínimo y máximo de calcio': '0,81 – 1,5%',
      'Mínimo y máximo de fósforo': '0,46 – 0,70%',
      'Máximo de humedad': '13%',
      'Máximo de cornezuelo': '0,003%',
      'Máximo de urea': '1,5%'
    }),
    other: MYCO
  },

  'bovigrand-embarque': {
    type: 'Alimento complementario.',
    species: 'Bovinos en general en condiciones de embarque.',
    use: 'Suplementación.',
    dose: '0,5 al 2,6 % del peso vivo en base seca.',
    purpose: 'Mantenimiento.',
    registration: '20774',
    processes: PROCESSES,
    ingredients: `${BASE_ING}, premezcla de embarque, fibra vegetal de trigo, alfalfa, ddgs.`,
    groups: [
      ['Mínimo de concentrados proteicos', '8%'],
      ['Mínimo de granos', '35%'],
      ['Máximo de subproductos de molinería', '40%']
    ],
    minerals: 'Premezcla de embarque y/o urea.',
    premix: EMBARQUE,
    shelfLife: SHELF,
    medicated: true,
    composition: comp({
      'Mínimo de proteína (NxF)': '12,50%',
      'Mínimo de extracto etéreo': '3%',
      'Máximo de fibra cruda': '17,40%',
      'Máximo de cenizas': '8,05%',
      'Máximo de cenizas insolubles en HCl': '2%',
      'Máximo de cloruro de sodio': '0,7%',
      'Mínimo y máximo de calcio': '0,81 – 1,5%',
      'Mínimo y máximo de fósforo': '0,35 – 0,6%',
      'Máximo de humedad': '13%',
      'Máximo de cornezuelo': '0,003%',
      'Máximo de urea': '1,0%'
    }),
    other: [...MYCO, monensina('32 mg/kg')]
  },

  'henoplus-14': henoplus({
    dose: '0,5 al 1,2 % del peso vivo en base seca una vez pasado el período de acostumbramiento.',
    from: '150 kg',
    reg: '187117',
    protein: '14%',
    premix: ENGORDE,
    monensina: '36 mg/kg'
  }),
  'henoplus-16': henoplus({
    dose: '1,5 al 3,0 % del peso vivo en base seca una vez pasado el período de acostumbramiento.',
    from: '120 kg',
    reg: '187079',
    protein: '16%',
    premix: STARTER,
    monensina: '45 mg/kg'
  }),
  'henoplus-18': henoplus({
    dose: '1,5 al 3,0 % del peso vivo en base seca una vez pasado el período de acostumbramiento.',
    from: '90 kg',
    reg: '187077',
    protein: '18%',
    premix: STARTER,
    monensina: '46 mg/kg'
  }),

  'vitalpro-14-autoconsumo': vitalpro({
    auto: true,
    from: '150 kg',
    reg: '187080',
    protein: '14%',
    premix: ENGORDE,
    ash: '19%',
    calcium: '0,8 – 1,1%',
    monensina: '36 mg/kg'
  }),
  'vitalpro-14-suministro-diaro': vitalpro({
    auto: false,
    from: '150 kg',
    reg: '187101',
    protein: '14%',
    premix: ENGORDE,
    ash: '8%',
    calcium: '0,75 – 1,0%',
    monensina: '36 mg/kg'
  }),
  'vitalpro-16-autoconsumo': vitalpro({
    auto: true,
    from: '120 kg',
    reg: '187100',
    protein: '16%',
    premix: STARTER,
    ash: '17%',
    calcium: '0,8 – 1,1%',
    monensina: '45 mg/kg'
  }),
  'vitalpro-16-suministro-diario': vitalpro({
    auto: false,
    from: '120 kg',
    reg: '187076',
    protein: '16%',
    premix: STARTER,
    ash: '8%',
    calcium: '0,9 – 1,15%',
    monensina: '50 mg/kg'
  }),
  'vitalpro-18-autoconsumo': vitalpro({
    auto: true,
    from: '90 kg',
    reg: '187083',
    protein: '18%',
    premix: STARTER,
    ash: '17%',
    calcium: '0,8 – 1,1%',
    monensina: '45 mg/kg'
  }),
  'vitalpro-18-suministro-diario': vitalpro({
    auto: false,
    from: '90 kg',
    reg: '187082',
    protein: '18%',
    premix: STARTER,
    ash: '8%',
    calcium: '0,8 – 1,1%',
    monensina: '50 mg/kg'
  })
}
