// Products, extracted from the Framer site (CMS). Edit here.
export type Product = {
  slug: string
  line: LineSlug
  href: string
  name: string
  tags: string[]
  protein: string
  short: string
  description: string
  images: string[]
  cardImage: string
  techSheet: string | null
  seoTitle: string
  seoDescription: string
}

export type LineSlug = 'dasein' | 'versaprot' | 'bovigrand' | 'henoplus' | 'vitalpro'

export const products: Product[] = [
  {
    "slug": "dasein-16",
    "line": "dasein",
    "href": "/productos/dasein/dasein-16",
    "name": "Daseín 16",
    "tags": [
      "Suministro Diario"
    ],
    "protein": "16% Proteína",
    "short": "Para recría de terneras de leche y destete de terneros de carne.",
    "description": "Este alimento premium ayuda a que los terneros alcancen rápidamente el consumo diario óptimo debido a su alta palatabilidad. La calidad de los ingredientes aporta un óptimo desarrollo a los animales. Recomendado para terneros de carne y de leche a partir de 120 kg de peso vivo.",
    "images": [
      "Nx83RSR8kvbHKOkyGNrwP3cB8E.png",
      "tMb3PgqRnevQVxREjlI2c5NMVcY.png"
    ],
    "cardImage": "Nx83RSR8kvbHKOkyGNrwP3cB8E.png",
    "techSheet": "https://drive.google.com/file/d/1Xg6v1YLC_8v9b1UhDjdZvnqr_qasswV9/view?usp=drive_link",
    "seoTitle": "Daseín 16 - Barraca Maciel - Alimentacion Premium para Ganado de Carne y Leche",
    "seoDescription": "Daseín, alimento premium para terneros de carne y de leche."
  },
  {
    "slug": "dasein-18",
    "line": "dasein",
    "href": "/productos/dasein/dasein-18",
    "name": "Daseín 18",
    "tags": [
      "Suministro Diario"
    ],
    "protein": "18% Proteína",
    "short": "Para cría de terneras de leche y destete de terneros de carne.",
    "description": "Este alimento premium ayuda a que los terneros alcancen rápidamente el consumo diario óptimo debido a su alta palatabilidad. La calidad de los ingredientes aporta un óptimo desarrollo a los animales. Recomendado para terneros de carne y de leche a partir de 90 kg de peso vivo.",
    "images": [
      "AL4bzlMmSrU8B4TY3PnOO8AeFU.png",
      "qXfQa4IW8KhXOI0NNH6ncNmySzo.png"
    ],
    "cardImage": "AL4bzlMmSrU8B4TY3PnOO8AeFU.png",
    "techSheet": "https://drive.google.com/file/d/1h3lJ248_aMWtK-uUGjEEnncOxh9rha1Q/view?usp=drive_link",
    "seoTitle": "Daseín 18 - Barraca Maciel - Alimentacion Premium para Ganado de Carne y Leche",
    "seoDescription": "Daseín, alimento premium para terneros de carne y de leche."
  },
  {
    "slug": "dasein-21",
    "line": "dasein",
    "href": "/productos/dasein/dasein-21",
    "name": "Daseín 21",
    "tags": [
      "Suministro Diario"
    ],
    "protein": "21% Proteína",
    "short": "Para iniciación de terneras de leche y destete precoz de terneros de carne.",
    "description": "Este alimento premium ayuda a que los terneros alcancen rápidamente el consumo diario óptimo debido a su alta palatabilidad. La calidad de los ingredientes aporta un óptimo desarrollo a los animales. Recomendado para terneros de carne a partir de 65 kg de peso vivo y terneros de leche a partir del inicio de la suplementación.",
    "images": [
      "M2f38PzskUCaqo01nq0Xn0towg.png",
      "v0CuHIkXzjniGUtFURd4J8x9mE.png"
    ],
    "cardImage": "M2f38PzskUCaqo01nq0Xn0towg.png",
    "techSheet": "https://drive.google.com/file/d/1xw6wMjs26oqxcXyG4WflvzNl0GqT6QI2/view?usp=drive_link",
    "seoTitle": "Daseín 21 - Barraca Maciel - Alimentacion Premium para Ganado de Carne y Leche",
    "seoDescription": "Daseín, alimento premium para terneros de carne y de leche."
  },
  {
    "slug": "versaprot",
    "line": "versaprot",
    "href": "/productos/versaprot/versaprot",
    "name": "Versaprot",
    "tags": [
      "Suministro Diario"
    ],
    "protein": "40% Proteína",
    "short": "Para ganado adulto y recría de terneros de carne.",
    "description": "Este concentrado proteico está especialmente formulado para ser complementado con granos y fibra en el diseño de dietas de recría. Aporta macro y microminerales, proteína y vitaminas A, D y E. Recomendado a partir de los 150 kg de peso vivo.",
    "images": [
      "zHe0KetzsBHNBl5HPmuS3ZixkIU.png",
      "9tF6Mk1pYAFnB8Y5msI2sZU1jlQ.png"
    ],
    "cardImage": "zHe0KetzsBHNBl5HPmuS3ZixkIU.png",
    "techSheet": "https://drive.google.com/file/d/1OKnYyDzYPFKsC7txOUsZMA8E_ottvUZY/view?usp=drive_link",
    "seoTitle": "Versaprot - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Versaprot: Para bovinos adultos y terneros de razas de carne. Aporta proteínas, vitaminas y minerales."
  },
  {
    "slug": "versaprot-terneros",
    "line": "versaprot",
    "href": "/productos/versaprot/versaprot-terneros",
    "name": "Versaprot Terneros",
    "tags": [
      "Autoconsumo"
    ],
    "protein": "35% Proteína",
    "short": "Para ganado adulto y terneros en etapa de iniciación.",
    "description": "Este concentrado proteico está especialmente formulado para complementar pasturas de mala calidad, pudiéndose suministrar a terneros desde el destete precoz en adelante. Ofrece una excelente calidad de proteína y asegura una buena performance.",
    "images": [
      "9hQ98pHELEoUWpNrsf4hfuh4JA.png",
      "sBajG69bIysM2J487Ysrbwpf70.png"
    ],
    "cardImage": "9hQ98pHELEoUWpNrsf4hfuh4JA.png",
    "techSheet": "https://drive.google.com/file/d/1X1CCW_GRuz3-y-_Y704-7zY0al0IXl1c/view?usp=drive_link",
    "seoTitle": "Versaprot Terneros - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Versaprot: Para bovinos adultos y terneros de razas de carne. Aporta proteínas, vitaminas y minerales."
  },
  {
    "slug": "bovigrand",
    "line": "bovigrand",
    "href": "/productos/bovigrand/bovigrand",
    "name": "Bovigrand",
    "tags": [
      "Suministro Diario",
      "Suministro Diario"
    ],
    "protein": "12,5% Proteína",
    "short": "Para mantenimiento y/o engorde de bovinos en general.",
    "description": "Este alimento complementario aporta una combinación de energía, proteína y minerales esenciales para la alimentación del ganado adulto. Su fórmula está pensada para potenciar el mantenimiento y/o engorde, adaptándose a diferentes tipos de pasturas y condiciones de alimentación.",
    "images": [
      "KwY9NMcLAQZSWkqLIQqmzEPo.png",
      "9D41egXoVbyPCgt1YplMJ9hCirg.png"
    ],
    "cardImage": "KwY9NMcLAQZSWkqLIQqmzEPo.png",
    "techSheet": "https://drive.google.com/file/d/16EuYUqLhcBrVyRBYaFXzIeH0GgfTtIBA/view?usp=drive_link",
    "seoTitle": "Bovigrand - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": " Bovigrand, para mantenimiento y/o engorde de bovinos en general."
  },
  {
    "slug": "bovigrand-embarque",
    "line": "bovigrand",
    "href": "/productos/bovigrand/bovigrand-embarque",
    "name": "Bovigrand Embarque",
    "tags": [
      "Autoconsumo",
      "Autoconsumo"
    ],
    "protein": "12,5% Proteína",
    "short": "Para mantenimiento y/o engorde de bovinos en general durante viaje en barco.",
    "description": "Ración especial para ser suminstrada como único alimento en condiciones de embarque de bovinos a partir de los 150 kg. Se ofrece a razón del 2.4 % del peso vivo dependiendo de la expectativa de ganancia requerida.",
    "images": [
      "vBElwTn0nmfMtFviUQZ9hl4MrCM.png",
      "ae1Ei7kpBqVASh6wSlMzbTyUQM.png"
    ],
    "cardImage": "vBElwTn0nmfMtFviUQZ9hl4MrCM.png",
    "techSheet": "https://drive.google.com/file/d/1kdQgK1Kibw4Mwk3IiGCTJXuPuStlN6hC/view?usp=drive_link",
    "seoTitle": "Bovigrand Embarque - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": " Bovigrand, para mantenimiento y/o engorde de bovinos en general."
  },
  {
    "slug": "henoplus-14",
    "line": "henoplus",
    "href": "/productos/henoplus/henoplus-14",
    "name": "Henoplus 14",
    "tags": [
      "Suministro Diario",
      "Autoconsumo"
    ],
    "protein": "14% Proteína",
    "short": "Para destete de terneros de carne.",
    "description": "Este alimento completo aporta una gran cantidad de fibra natural obtenida de la molienda de fardos. Puede ser empleado en comederos de autoconsumo tanto en suplementación de pasturas como suministro ad libitum en corrales una vez realizado el acostumbramiento. También puede suministrarse en comederos lineales con cantidades prescritas.",
    "images": [
      "HdVg9NoKZARmVZtHKWXRJ4pGBTY.png",
      "WFC5t9cN5cGDukRCsfOMN3Td7W0.png"
    ],
    "cardImage": "HdVg9NoKZARmVZtHKWXRJ4pGBTY.png",
    "techSheet": "https://drive.google.com/file/d/19_uHNDkSPi_f7WjGYVYn66e8xOxmo1z4/view?usp=drive_link",
    "seoTitle": "Henoplus 14 - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "henoplus-16",
    "line": "henoplus",
    "href": "/productos/henoplus/henoplus-16",
    "name": "Henoplus 16",
    "tags": [
      "Suministro Diario",
      "Autoconsumo"
    ],
    "protein": "16% Proteína",
    "short": "Para destete de terneros de carne y recría de terneras de leche.",
    "description": "Este alimento completo aporta una gran cantidad de fibra natural obtenida de la molienda de fardos. Puede ser empleado en comederos de autoconsumo tanto en suplementación de pasturas como suministro ad libitum en corrales una vez realizado el acostumbramiento. También puede suministrarse en comederos lineales con cantidades prescritas.",
    "images": [
      "muKn7JjLSeJKBwHOQmP6bF9T7c.png",
      "MiB1DvPbUwOMNZwrQpNujbeU.png"
    ],
    "cardImage": "muKn7JjLSeJKBwHOQmP6bF9T7c.png",
    "techSheet": "https://drive.google.com/file/d/1cB1x_Bsf6ZuwR-epr4DCB8vl_3gaDHTG/view?usp=drive_link",
    "seoTitle": "Henoplus 16 - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "henoplus-18",
    "line": "henoplus",
    "href": "/productos/henoplus/henoplus-18",
    "name": "Henoplus 18",
    "tags": [
      "Suministro Diario",
      "Autoconsumo"
    ],
    "protein": "18% Proteína",
    "short": "Para destete precoz de terneros de carne y cría de terneras de leche.",
    "description": "Este alimento completo aporta una gran cantidad de fibra natural obtenida de la molienda de fardos. Puede ser empleado en comederos de autoconsumo tanto en suplementación de pasturas como suministro ad libitum en corrales una vez realizado el acostumbramiento. También puede suministrarse en comederos lineales con cantidades prescritas",
    "images": [
      "GZIH3chNsF35bbbOpUEkDGfgK8.png",
      "JPrD5Mygs4yjDhwyCrGOEuNuFc.png"
    ],
    "cardImage": "GZIH3chNsF35bbbOpUEkDGfgK8.png",
    "techSheet": "https://drive.google.com/file/d/19Fi7-edgzNdyDyBW-0JcTaI9DaSL0Shj/view?usp=drive_link",
    "seoTitle": "Henoplus 18 - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "vitalpro-14-autoconsumo",
    "line": "vitalpro",
    "href": "/productos/vitalpro/vitalpro-14-autoconsumo",
    "name": "Vitalpro 14",
    "tags": [
      "Autoconsumo"
    ],
    "protein": "14% Proteína",
    "short": "Para recría de terneros de carne.",
    "description": "Este alimento asegura un desarrollo armónico y saludable del ternero, siendo un suplemento ideal para pasturas de buena calidad. Diseñado para su uso en la recría a partir de los 150 kg de peso vivo. Consumo restringido por sal.",
    "images": [
      "JtjJnvZPHXfMGGq1mtEjxa6Dnqs.png",
      "DZDQZPY8ZZlVLMyTBFqsIS5LEA.png"
    ],
    "cardImage": "JtjJnvZPHXfMGGq1mtEjxa6Dnqs.png",
    "techSheet": "https://drive.google.com/file/d/1rExkERuQ-5cICcCjq92uQuViOw-SSmAN/view?usp=drive_link",
    "seoTitle": "Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "vitalpro-14-suministro-diaro",
    "line": "vitalpro",
    "href": "/productos/vitalpro/vitalpro-14-suministro-diaro",
    "name": "Vitalpro 14",
    "tags": [
      "Suministro Diario"
    ],
    "protein": "14% Proteína",
    "short": "Para recría de terneros de carne.",
    "description": "Este alimento asegura un desarrollo armónico y saludable del ternero, siendo un suplemento ideal para pasturas de buena calidad. Diseñado para su uso en la recría a partir de los 150 kg de peso vivo.",
    "images": [
      "cZbV79IIARvuOT9c6bgRPqgc6rE.png",
      "8N3DYSo4QsTi21FD8hlYvgb9HY.png"
    ],
    "cardImage": "cZbV79IIARvuOT9c6bgRPqgc6rE.png",
    "techSheet": "https://drive.google.com/file/d/1nUsw-EiOKp7NgzsaWMrc713X-xVJE6ut/view?usp=drive_link",
    "seoTitle": "Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "vitalpro-16-autoconsumo",
    "line": "vitalpro",
    "href": "/productos/vitalpro/vitalpro-16-autoconsumo",
    "name": "Vitalpro 16",
    "tags": [
      "Autoconsumo"
    ],
    "protein": "16% Proteína",
    "short": "Para destete de terneros de carne.",
    "description": "Este alimento asegura un desarrollo armónico y saludable del ternero, siendo un suplemento ideal para pasturas de buena calidad. Diseñado para su uso a partir de los 120 Kg de peso vivo. Consumo restringido por sal.",
    "images": [
      "cB3n89T7ZsV7S6TmeLdAxnOKTQ.png",
      "rWjd5tQr5nfzGnzv85W0CUcI2c.png"
    ],
    "cardImage": "cB3n89T7ZsV7S6TmeLdAxnOKTQ.png",
    "techSheet": "https://drive.google.com/file/d/1oJNhKH9HzDqm4XP4teDYt6rxjadcpWDK/view?usp=drive_link",
    "seoTitle": "Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "vitalpro-16-suministro-diario",
    "line": "vitalpro",
    "href": "/productos/vitalpro/vitalpro-16-suministro-diario",
    "name": "Vitalpro 16",
    "tags": [
      "Suministro Diario"
    ],
    "protein": "16% Proteína",
    "short": "Para destete de terneros de carne.",
    "description": "Este alimento asegura un desarrollo armónico y saludable del ternero, siendo un suplemento ideal para pasturas de buena calidad. Diseñado para su uso a partir de los 120 Kg de peso vivo.",
    "images": [
      "2xYUnyH2aVYlISmlZfyUxdlGfg.png",
      "pGzbPylFB5KsLoaFf8w1bMzv5Eo.png"
    ],
    "cardImage": "2xYUnyH2aVYlISmlZfyUxdlGfg.png",
    "techSheet": "https://drive.google.com/file/d/1L60cg_Yutc7ESI2_JzNhK_Gn2tT93qwM/view?usp=drive_link",
    "seoTitle": "Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "vitalpro-18-autoconsumo",
    "line": "vitalpro",
    "href": "/productos/vitalpro/vitalpro-18-autoconsumo",
    "name": "Vitalpro 18",
    "tags": [
      "Autoconsumo"
    ],
    "protein": "18% Proteína",
    "short": "Para destete de terneros de carne.",
    "description": "Este alimento asegura un desarrollo armónico y saludable del ternero, siendo un suplemento ideal para pasturas de buena calidad. Diseñado para su uso a partir de los 90 Kg de peso vivo. Consumo restringido por sal.",
    "images": [
      "QMG4I3BH0yudULqrsbn7EV2c3xo.png",
      "EPQywZsGU8oitqSuyCjJFc9NxY.png"
    ],
    "cardImage": "QMG4I3BH0yudULqrsbn7EV2c3xo.png",
    "techSheet": "https://drive.google.com/file/d/1S0E570DqxhCJioYHvA31IRSJH7BLsFlI/view?usp=drive_link",
    "seoTitle": "Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  },
  {
    "slug": "vitalpro-18-suministro-diario",
    "line": "vitalpro",
    "href": "/productos/vitalpro/vitalpro-18-suministro-diario",
    "name": "Vitalpro 18",
    "tags": [
      "Suministro Diario"
    ],
    "protein": "18% Proteína",
    "short": "Para destete de terneros de carne.",
    "description": "Este alimento asegura un desarrollo armónico y saludable del ternero, siendo un suplemento ideal para pasturas de buena calidad. Diseñado para su uso a partir de los 90 Kg de peso vivo.",
    "images": [
      "bGFMnRMp9bpSKo5v6ibQGvzu4.png",
      "S1pf4mE0npeMtoACjZh8pB7M8Eo.png"
    ],
    "cardImage": "bGFMnRMp9bpSKo5v6ibQGvzu4.png",
    "techSheet": "https://drive.google.com/file/d/1GA-FHJS61GFB10MyfSKnn3mT5lGHoXUr/view?usp=drive_link",
    "seoTitle": "Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
    "seoDescription": "Alimentos diseñados para una producción ganadera exitosa. Somos una empresa familiar con más de 50 años de trayectoria en nutrición animal en Uruguay. Producimos raciones de alta calidad para ganado vacuno de carne y lechero."
  }
] as Product[]
