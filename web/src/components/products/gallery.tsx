'use client'

import { useRef, useState } from 'react'

import { cn } from '@/lib/utils'

// Product image slideshow: arrows, dots, swipe. Same look as the Framer slideshow.
export function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0)
  const drag = useRef<{ x: number; dx: number; id: number } | null>(null)
  const [dx, setDx] = useState(0)
  const n = images.length
  const go = (i: number) => setIndex(((i % n) + n) % n)

  return (
    <div
      className="relative h-[364px] w-full touch-pan-y overflow-hidden rounded-[18px] bg-sand select-none md:h-[600px] lg:h-[464px]"
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('button')) return
        drag.current = { x: e.clientX, dx: 0, id: e.pointerId }
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={(e) => {
        if (!drag.current) return
        drag.current.dx = e.clientX - drag.current.x
        setDx(drag.current.dx)
      }}
      onPointerUp={() => {
        const d = drag.current?.dx ?? 0
        drag.current = null
        setDx(0)
        if (Math.abs(d) > 40) go(index + (d < 0 ? 1 : -1))
      }}
      onPointerCancel={() => {
        drag.current = null
        setDx(0)
      }}
    >
      <ul
        className={cn(
          'flex h-full gap-2.5',
          !dx && 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
        )}
        style={{ transform: `translateX(calc(${-index} * (100% + 10px) + ${dx}px))` }}
      >
        {images.map((src, i) => (
          <li key={src} className="h-full w-full shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/${src}`}
              alt={i === 0 ? alt : ''}
              draggable={false}
              className={cn('size-full object-cover', i > 0 && 'rounded-[32px]')}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
          </li>
        ))}
      </ul>
      {n > 1 && (
        <>
          <div className="pointer-events-none absolute inset-5 flex items-center justify-between">
            <Arrow dir="left" onClick={() => go(index - 1)} />
            <Arrow dir="right" onClick={() => go(index + 1)} />
          </div>
          <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 rounded-full bg-black/20">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Imagen ${i + 1}`}
                onClick={() => go(i)}
                className={cn(
                  'flex h-[30px] w-[25px] cursor-pointer items-center justify-center',
                  i === 0 ? 'pl-2.5 pr-[5px]' : 'pr-2.5 pl-[5px]',
                  i > 0 && i < n - 1 && 'px-[5px]'
                )}
              >
                <span
                  className={cn(
                    'size-2.5 rounded-full bg-white transition-opacity',
                    i === index ? 'opacity-100' : 'opacity-50'
                  )}
                />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function Arrow({ dir, onClick }: { dir: 'left' | 'right'; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={dir === 'left' ? 'Imagen anterior' : 'Imagen siguiente'}
      onClick={onClick}
      className="pointer-events-auto size-10 cursor-pointer rounded-lg bg-black/20"
    >
      <svg viewBox="0 0 40 40" className="size-10" aria-hidden="true">
        <path
          fill="none"
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d={dir === 'left' ? 'M22.5 12.5 15 20l7.5 7.5' : 'M17.5 12.5 25 20l-7.5 7.5'}
        />
      </svg>
    </button>
  )
}
