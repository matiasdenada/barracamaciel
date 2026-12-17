'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { IconWhatsapp } from '@/components/icons/brand'
import { nav, site } from '@/content/site'
import { cn } from '@/lib/utils'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'

// Sticky header: hides when scrolling down, comes back when scrolling up (like the Framer site).
// Desktop ≥1200: links + "Chatea con Nosotros". Tablet/phone: icon buttons + menu.
export function Header() {
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const last = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const dy = y - last.current
      last.current = y
      if (y < 80) setHidden(false)
      else if (dy > 4) setHidden(true)
      else if (dy < -4) setHidden(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky -top-px z-10 w-full">
      <div
        className={cn(
          'bg-background transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]',
          hidden && !open && '-translate-y-[150px] opacity-0'
        )}
      >
        {/* Desktop */}
        <div className="hidden h-20 items-center justify-center px-[100px] py-6 lg:flex">
          <div className="flex w-full max-w-[1000px] items-center gap-8">
            <div className="flex flex-1 items-center">
              <Logo />
            </div>
            <nav className="flex items-center gap-8">
              {nav.map((l) => (
                <Button key={l.href} asChild variant="link">
                  <Link href={l.href}>
                    <span>{l.label}</span>
                  </Link>
                </Button>
              ))}
            </nav>
            <Button asChild>
              <a href={site.whatsapp}>
                <IconWhatsapp className="size-5" />
                <span>Chatea con Nosotros</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Tablet + phone */}
        <div className={cn('flex flex-col gap-6 px-4 pt-4 md:px-10 lg:hidden', open ? 'pb-[30px]' : 'pb-4')}>
          <div className="flex h-[52px] items-center gap-2.5">
            <div className="flex flex-1 items-center">
              <Logo />
            </div>
            {!open && (
              <div className="flex items-center gap-2.5">
                <Button asChild variant="outline" size="icon" className="w-[47px]">
                  <a href={site.phone} aria-label="Llamar por teléfono">
                    <Phone className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
                  </a>
                </Button>
                <Button asChild size="icon">
                  <a href={site.whatsapp} aria-label="WhatsApp">
                    <IconWhatsapp className="size-5" />
                  </a>
                </Button>
              </div>
            )}
            <button
              type="button"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-[52px] w-11 cursor-pointer items-center justify-center"
            >
              <span className="relative block size-7">
                <span
                  className={cn(
                    'absolute left-1/2 h-0.5 rounded-full bg-[#1c1c1b] transition-all duration-300',
                    open ? 'top-[13px] w-[20px] -translate-x-1/2 rotate-45' : 'top-[7px] w-[17px] -translate-x-1/2'
                  )}
                />
                <span
                  className={cn(
                    'absolute top-[13px] left-[calc(39.3%-5.5px)] h-0.5 w-[11px] rounded-full bg-[#1c1c1b] transition-opacity duration-300',
                    open && 'opacity-0'
                  )}
                />
                <span
                  className={cn(
                    'absolute left-1/2 h-0.5 rounded-full bg-[#1c1c1b] transition-all duration-300',
                    open ? 'top-[13px] w-[20px] -translate-x-1/2 -rotate-45' : 'bottom-[7px] w-[17px] -translate-x-1/2'
                  )}
                />
              </span>
            </button>
          </div>

          {open && (
            <div className="flex flex-col gap-6">
              <nav className="flex flex-col gap-8">
                {nav.map((l) => (
                  <Button key={l.href} asChild variant="link" className="w-full">
                    <Link href={l.href} onClick={() => setOpen(false)}>
                      <span>{l.label}</span>
                    </Link>
                  </Button>
                ))}
              </nav>
              <div className="flex flex-col gap-2.5">
                <Button asChild variant="outline" className="w-full">
                  <a href={site.phone}>
                    <Phone className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
                    <span>Llamar por Teléfono</span>
                  </a>
                </Button>
                <Button asChild className="w-full">
                  <a href={site.whatsapp}>
                    <IconWhatsapp className="size-5" />
                    <span>Chatea con Nosotros</span>
                  </a>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function Logo() {
  return (
    <Link href="/" aria-label="Barraca Maciel, inicio" className="block h-[38px] w-[61px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo.svg" alt="Barraca Maciel" width={61} height={38} className="h-[38px] w-[61px]" />
    </Link>
  )
}
