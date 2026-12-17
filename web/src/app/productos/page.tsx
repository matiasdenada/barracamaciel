import type { Metadata } from "next";
import { Search } from "lucide-react";

import { CatalogView } from "@/components/products/catalog-view";
import { OpenSearchButton } from "@/components/search/open-search-button";
import { catalog } from "@/content/catalog";
import {
  LUCIDE_STROKE_MD_CLASS,
  LUCIDE_STROKE_SM_CLASS,
} from "@/utils/lucideIconStrokeClass";

export const metadata: Metadata = {
  title:
    "Productos - Barraca Maciel - Alimentos Premium para Ganado de Carne y Leche",
  alternates: { canonical: "/productos" },
};

export default function ProductosPage() {
  return (
    <>
      <section className="relative aspect-[390/217] overflow-hidden bg-sand md:aspect-[1440/629]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/50RFm2CNAt9jayag5s7VLZLJQp4.webp"
          alt="Productos Barraca Maciel"
          className="absolute top-[3.2%] left-0 h-auto w-full md:top-[-9.5%]"
        />
      </section>

      <section className="flex justify-center bg-white px-5 pt-14 pb-6 md:px-8 md:pb-8 lg:px-[50px] lg:pt-16">
        <div className="flex w-full max-w-[1000px] flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <h1 className="type-h2 flex-1">Nuestros productos</h1>
              <OpenSearchButton
                variant="outline"
                emphasis="low"
                aria-label="Buscar Según tus Necesidades"
                className="w-[45px] px-0 md:hidden"
              >
                <Search className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
              </OpenSearchButton>
            </div>
          </div>
          <p className="font-sans text-[18px] leading-[27px] md:max-w-[660px] lg:text-[21.33px] lg:leading-[32px]">
            En Barraca Maciel creemos que una producción exitosa comienza con la
            mejor alimentación, por eso estamos comprometidos a elaborar
            productos con los más altos estándares. Cubrimos las necesidades
            nutricionales de cada establecimiento gracias a nuestras líneas
            específicas y, además, fórmulas creadas a medida.
          </p>
        </div>
      </section>

      <CatalogView
        catalog={catalog}
        search={
          <OpenSearchButton variant="outline" emphasis="low" size="sm">
            <Search className={`size-4 ${LUCIDE_STROKE_SM_CLASS}`} />
            <span>Buscar Según tus Necesidades</span>
          </OpenSearchButton>
        }
      />
    </>
  );
}
