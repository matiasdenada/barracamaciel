import { Fragment } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

import { LUCIDE_STROKE_SM_CLASS } from '@/utils/lucideIconStrokeClass'

/** Visible trail; the last item is the current page. Pass the same items to breadcrumbJsonLd. */
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className="flex flex-wrap items-center gap-x-2 text-[14px] leading-[21px]">
        {items.map((it, i) =>
          i < items.length - 1 ? (
            <Fragment key={it.path}>
              <li>
                <Link href={it.path} className="block py-1 font-sans-lf text-black/60 transition-colors hover:text-ink">
                  {it.name}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className={`size-4 text-black/40 ${LUCIDE_STROKE_SM_CLASS}`} />
              </li>
            </Fragment>
          ) : (
            <li key={it.path} aria-current="page" className="py-1 font-heading-lf text-ink">
              {it.name}
            </li>
          )
        )}
      </ol>
    </nav>
  )
}
