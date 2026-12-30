import { Fragment } from 'react'
import Link from 'next/link'

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'

type Crumb = { name: string; path: string }

// Trails longer than this many letters don't fit on one line on phones; shorter ones only miss on very small ones.
const LONG = 36

/** Trail for a page; the last item is the current one. Pass the same items to breadcrumbJsonLd.
 *  Where it doesn't fit on one line, the middle levels collapse into a "…" menu. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const first = items[0]
  const middle = items.slice(1, -1)
  const current = items[items.length - 1]
  const long = items.reduce((n, it) => n + it.name.length, 0) > LONG
  const whenFits = long ? 'max-[480px]:hidden' : 'max-[360px]:hidden'
  const whenTight = long ? 'min-[480px]:hidden' : 'min-[360px]:hidden'

  return (
    <Breadcrumb className={className}>
      <BreadcrumbList className="max-[360px]:gap-1">
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href={first.path}>{first.name}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className={whenTight}>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              aria-label="Ver niveles intermedios"
              className="relative cursor-pointer rounded-md text-ink transition-colors outline-none after:absolute after:-inset-2 hover:bg-primary/6 focus-visible:ring-[3px] focus-visible:ring-ring/40 data-[state=open]:bg-primary/6"
            >
              <BreadcrumbEllipsis />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {middle.map((it) => (
                <DropdownMenuItem key={it.path} asChild>
                  <Link href={it.path}>{it.name}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator className={whenTight} />
        {middle.map((it) => (
          <Fragment key={it.path}>
            <BreadcrumbItem className={whenFits}>
              <BreadcrumbLink asChild>
                <Link href={it.path}>{it.name}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className={whenFits} />
          </Fragment>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{current.name}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
