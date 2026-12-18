'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

// Shows the first third of its content with a fade and a "Leer Más" button.
// The full content is always in the HTML (clipped with max-height, never display:none),
// so search engines index all of it.
export function CollapsibleFade({ children, id }: { children: React.ReactNode; id: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [height, setHeight] = useState<number | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setHeight(Math.round(el.scrollHeight / 3))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el.firstElementChild ?? el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="relative">
      <div
        id={id}
        ref={ref}
        className={open ? '' : 'max-h-[560px] overflow-hidden'}
        style={!open && height ? { maxHeight: height } : undefined}
      >
        {children}
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex h-64 items-end justify-center bg-gradient-to-b from-white/0 via-white/80 to-white pb-6 md:h-40 md:items-center md:via-white/85 md:pt-10 md:pb-0">
          <Button
            variant="outline"
            className="max-md:w-full"
            aria-expanded={false}
            aria-controls={id}
            onClick={() => setOpen(true)}
          >
            <span>Leer Más</span>
            <Plus className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
          </Button>
        </div>
      )}
    </div>
  )
}
