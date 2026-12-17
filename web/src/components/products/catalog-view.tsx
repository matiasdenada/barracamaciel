"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ProductCard } from "@/components/products/product-card";
import { CustomFormulaCard } from "@/components/site/lines-grid";
import type { catalog as Catalog } from "@/content/catalog";
import { cn } from "@/lib/utils";

type Line = (typeof Catalog)[number];

// /productos: chips to show all lines or just one, then the line sections.
export function CatalogView({
  catalog,
  search,
}: {
  catalog: Line[];
  search?: React.ReactNode;
}) {
  const [filter, setFilter] = useState("todas");
  const scroller = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  const updateEdges = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({
      left: el.scrollLeft > 1,
      right: max > 1 && el.scrollLeft < max - 1,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    const ro = new ResizeObserver(updateEdges);
    if (scroller.current) ro.observe(scroller.current);
    return () => ro.disconnect();
  }, [updateEdges]);

  // Links like /productos#henoplus-linea keep working: they show all lines and scroll there.
  useEffect(() => {
    const onHash = () => {
      if (/-linea$/.test(location.hash)) setFilter("todas");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Chips: Daseín second among the lines; the sections below keep their order.
  const chipOrder = [...catalog];
  const di = chipOrder.findIndex((l) => l.line === "dasein");
  if (di === 0 && chipOrder.length > 1)
    [chipOrder[0], chipOrder[1]] = [chipOrder[1], chipOrder[0]];

  const visible =
    filter === "todas" ? catalog : catalog.filter((l) => l.line === filter);

  return (
    <>
      <div className="flex justify-center bg-white px-5 pb-4 md:px-8 lg:px-[50px]">
        <div className="relative -mx-5 w-[calc(100%+40px)] max-w-[1000px] md:mx-0 md:w-full">
          <div
            ref={scroller}
            onScroll={updateEdges}
            className="overflow-x-auto px-5 [scrollbar-width:none] md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex w-max items-center gap-2">
              {search && (
                // Tablet/desktop: search first in the row, then a divider, then the chips. Phones keep the icon by the title.
                <div className="hidden items-center gap-2 md:flex">
                  {search}
                  <div aria-hidden className="mx-1 h-6 w-px bg-ink/15" />
                </div>
              )}
              <ToggleGroup
                type="single"
                value={filter}
                onValueChange={(v) => v && setFilter(v)}
                aria-label="Filtrar por línea"
                className="w-max"
              >
                <ToggleGroupItem value="todas">Todas</ToggleGroupItem>
                {chipOrder.map((l) => (
                  <ToggleGroupItem key={l.line} value={l.line}>
                    {l.name}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
          {/* Fades on the sides when the chips overflow (phones) */}
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent transition-opacity duration-200",
              edges.left ? "opacity-100" : "opacity-0",
            )}
          />
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent transition-opacity duration-200",
              edges.right ? "opacity-100" : "opacity-0",
            )}
          />
        </div>
      </div>

      {visible.map((line, i) => {
        const last = i === visible.length - 1;
        return (
          <Fragment key={line.line}>
            {i > 0 && (
              <div className="px-5 md:px-8 lg:px-0">
                <div className="mx-auto h-px max-w-[1000px] bg-[#e0e0e0]" />
              </div>
            )}
            <section
              id={`${line.line}-linea`}
              className={cn(
                "flex scroll-mt-20 justify-center bg-white px-5 py-10 md:px-8 md:py-14 lg:px-[50px] lg:py-10",
                last && "lg:pb-[88px]",
              )}
            >
              <div className="flex w-full max-w-[1000px] flex-col gap-8 md:gap-10">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <h2 className="type-h3 md:max-lg:text-[24px] md:max-lg:leading-[33.6px]">
                      {line.name}
                    </h2>
                    <p className="font-sans text-[18px] leading-[27px] md:max-w-[460px] lg:max-w-[500px] lg:text-[21.33px] lg:leading-[32px]">
                      {line.description}
                    </p>
                  </div>
                  <div className="flex flex-col gap-10 md:grid md:grid-cols-2 md:gap-14 lg:grid-cols-3">
                    {line.products.map((p) => (
                      <ProductCard key={p.slug} product={p} />
                    ))}
                  </div>
                </div>
                {last && <CustomFormulaCard />}
              </div>
            </section>
          </Fragment>
        );
      })}
    </>
  );
}
