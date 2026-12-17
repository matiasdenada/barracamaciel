import type { LineSlug } from "./products";

export type Line = {
  slug: LineSlug;
  name: string;
  description: string;
  image: string;
  /** Extra words people search for that aren't in the product texts (search only). */
  searchKeywords: string;
};

// The five product lines, in the order the site shows them.
export const lines: Line[] = [
  {
    slug: "dasein",
    name: "Daseín",
    description: "Alimento premium para terneros de carne y de leche.",
    image: "/images/2yPsS7JHdsMTS46C8oe9UOXGm4.webp",
    searchKeywords: "tambo guachera",
  },
  {
    slug: "versaprot",
    name: "Versaprot",
    description:
      "Para bovinos adultos y terneros de razas de carne. Aporta proteínas, vitaminas y minerales.",
    image: "/images/SPs9gR1Q0m0PkamzWQE5SgglY.webp",
    searchKeywords: "suplemento proteico nucleo",
  },
  {
    slug: "bovigrand",
    name: "Bovigrand",
    description: "Para mantenimiento y/o engorde de bovinos en general.",
    image: "/images/aHmx9no4vXyGKJBTOqq1DpsPMK4.webp",
    searchKeywords: "feedlot corral novillos exportacion",
  },
  {
    slug: "henoplus",
    name: "Henoplus",
    description:
      "Para terneros de razas de carne y de leche. Formulado con fibra natural de pasturas.",
    image: "/images/fhzn2sSmJG0tdIZXEX85tahhMg.webp",
    searchKeywords: "tambo guachera fardo",
  },
  {
    slug: "vitalpro",
    name: "Vitalpro",
    description: "Para terneros de razas de carne.",
    image: "/images/Kr9nwRDRdsjUAC4dp43Pp8dJX8U.webp",
    searchKeywords: "recria",
  },
];

export const lineHref = (slug: LineSlug) => `/productos#${slug}-linea`;
