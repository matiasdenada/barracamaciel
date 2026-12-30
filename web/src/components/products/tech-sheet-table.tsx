import { TriangleAlert } from 'lucide-react'

import { CollapsibleFade } from '@/components/products/collapsible-fade'
import { manufacturer, premixRegistration, registrationExpiry, type TechSheet } from '@/content/tech-sheets'

type Row = [string, string]
type Group = { title: string; note?: string; rows: Row[]; numeric?: boolean }

function groupsFor(slug: string, s: TechSheet, bag?: string): Group[] {
  const premixReg = s.premix ? premixRegistration[s.premix] : undefined
  const general: Row[] = [
    ['Tipo de producto', s.type],
    ...(bag ? ([['Presentación', `Bolsa de ${bag}.`]] as Row[]) : []),
    ['Especie de destino', s.species],
    ['Modo de uso', s.use],
    ...(s.dose ? ([['Dosis diaria', s.dose]] as Row[]) : []),
    ['Finalidad productiva', s.purpose],
    ['Número de registro', s.registration],
    ['Vencimiento del registro', registrationExpiry[slug]],
    ['Procesos', s.processes]
  ]
  const formula: Row[] = [
    ['Ingredientes probables', s.ingredients],
    ...(s.groups ?? []).map(([k, v]): Row => [k, v]),
    ...(s.minerals ? ([['Minerales y otros agregados', s.minerals]] as Row[]) : []),
    ...(s.premix ? ([['Núcleo', s.premix]] as Row[]) : []),
    ...(premixReg
      ? ([
          ['Número de registro del núcleo', premixReg.number],
          ['Vencimiento del núcleo', premixReg.expiry]
        ] as Row[])
      : [])
  ]
  const storage: Row[] = [
    ...(s.storage ? ([['Condiciones de conservación', s.storage]] as Row[]) : []),
    ['Período de validez', s.shelfLife]
  ]
  return [
    { title: 'Información general', rows: general },
    { title: 'Formulación', rows: formula },
    { title: 'Composición química cuantitativa', note: 'Expresado en base seca', rows: s.composition, numeric: true },
    { title: 'Otros', rows: s.other, numeric: true },
    { title: 'Conservación', rows: storage },
    { title: 'Elaborado por', rows: manufacturer }
  ]
}

export function TechSheetTable({
  slug,
  sheet,
  techSheetUrl,
  bag
}: {
  slug: string
  sheet: TechSheet
  techSheetUrl: string | null
  bag?: string
}) {
  return (
    <section id="ficha-tecnica" className="flex scroll-mt-24 justify-center bg-white md:px-8 md:pb-16 lg:px-16">
      <div className="flex w-full max-w-[1000px] flex-col gap-8 border-ink/8 bg-cream px-5 py-10 max-md:border-b md:rounded-2xl md:p-8">
        <div className="flex flex-col gap-3">
          <h2 className="type-h3 md:max-lg:text-[24px] md:max-lg:leading-[33.6px]">Ficha técnica</h2>
          <p className="font-sans-lf text-[14px] leading-[21px] text-black/70 md:text-[15px] md:leading-[22.5px]">
            Datos de la ficha técnica oficial del producto
            {techSheetUrl && (
              <>
                {' '}
                (
                <a
                  href={techSheetUrl}
                  target="_blank"
                  rel="noopener"
                  className="underline underline-offset-2 hover:text-ink"
                >
                  ver PDF
                </a>
                )
              </>
            )}
            .
          </p>
        </div>

        {sheet.medicated && (
          <div
            role="note"
            className="flex items-start gap-3 rounded-lg bg-cream-dark px-4 py-3 font-sans-lf text-[14px] leading-[21px] md:text-[15px] md:leading-[22.5px]"
          >
            <TriangleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden />
            <p>
              <strong className="font-heading-lf font-normal">Alimento medicado:</strong> no suministrar a equinos.
              Podría ser fatal.
            </p>
          </div>
        )}

        <CollapsibleFade id="ficha-tecnica-tabla">
          <table className="w-full border-collapse text-left font-sans-lf text-[14px] leading-[21px] md:text-[15px] md:leading-[22.5px]">
            {groupsFor(slug, sheet, bag).map((g) => (
              <tbody key={g.title} className="border-t border-ink/15 first:border-t-0">
                <tr>
                  <th
                    colSpan={2}
                    scope="colgroup"
                    className="pt-8 pb-3 align-bottom font-heading-lf text-[18px] leading-[25px] font-normal [tbody:first-child_&]:pt-0"
                  >
                    {g.title}
                    {g.note && (
                      <span className="block font-sans text-[14px] text-black/60 md:ml-2 md:inline">
                        ({g.note})
                      </span>
                    )}
                  </th>
                </tr>
                {g.rows.map(([label, value]) => (
                  <tr
                    key={label}
                    className={`border-t border-ink/10 max-md:flex max-md:py-2.5 ${g.numeric ? 'max-md:justify-between max-md:gap-4' : 'max-md:flex-col max-md:gap-0.5'}`}
                  >
                    <th scope="row" className="font-normal text-black/60 md:w-[38%] md:py-2.5 md:pr-6 md:align-top">
                      {label}
                    </th>
                    <td
                      className={`text-ink md:py-2.5 md:align-top ${g.numeric ? 'max-md:shrink-0 max-md:text-right' : ''}`}
                    >
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </CollapsibleFade>
      </div>
    </section>
  )
}
