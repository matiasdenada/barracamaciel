import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import type { Product } from '@/content/products'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-md bg-[#fafafa] inset-ring inset-ring-[rgba(198,207,198,0.61)] px-1.5 py-0.5 font-sans-lf text-[14px] leading-[21px]">
      {children}
    </span>
  )
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <Link href={product.href} className="flex w-full flex-col gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/images/${product.cardImage}`}
          alt={product.name}
          loading="lazy"
          className="h-[300px] w-full rounded-[18px] bg-sand object-cover md:h-[264px]"
        />
        <div className="flex flex-col gap-1">
          <div className="flex flex-col gap-2">
            <p className="type-title">{product.name}</p>
            <div className="flex flex-wrap gap-2.5">
              {[...new Set([...product.tags, ...(product.bag ? [product.bag] : [])])].map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
          <p className="type-body text-[#535353]">{product.short}</p>
        </div>
      </Link>
      <Button asChild variant="link" size="sm" className="h-10">
        <Link href={product.href}>
          <span>Ver Producto</span>
          <ArrowRight className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
        </Link>
      </Button>
    </div>
  )
}
