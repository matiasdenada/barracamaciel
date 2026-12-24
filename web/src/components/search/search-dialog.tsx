'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, XCircle } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { cn } from '@/lib/utils'
import { highlight, search, type SearchResult } from '@/lib/search'
import { LUCIDE_STROKE_MD_24_CLASS, LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'
import { registerSearch } from './store'

export function SearchDialog() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = useMemo(() => search(query), [query])

  useEffect(() => {
    registerSearch({
      open: () => {
        setOpen(true)
        inputRef.current?.focus({ preventScroll: true })
      }
    })
    // /productos?buscar=1 (old links, and the fallback) opens the search on load.
    const url = new URL(window.location.href)
    if (url.searchParams.has('buscar')) {
      url.searchParams.delete('buscar')
      history.replaceState(history.state, '', url.pathname + url.search + url.hash)
      setOpen(true)
      inputRef.current?.focus({ preventScroll: true })
    }
    return () => registerSearch(null)
  }, [])

  useEffect(() => setActive(0), [query])

  // Results are plain links (not <Link>), so warm the router for the top hits as they appear; the
  // first tap then navigates instantly instead of closing the sheet and waiting on the network.
  useEffect(() => {
    if (!open) return
    for (const r of results.slice(0, 6)) router.prefetch(r.url)
  }, [open, results, router])

  // Lock the page while search is open. iOS Safari ignores overflow:hidden on body, so the page is
  // pinned with position:fixed (and put back where it was on close).
  useEffect(() => {
    if (!open) return
    const y = window.scrollY
    const b = document.body.style
    const prev = { position: b.position, top: b.top, left: b.left, right: b.right, overflow: b.overflow }
    Object.assign(b, { position: 'fixed', top: `-${y}px`, left: '0', right: '0', overflow: 'hidden' })
    const html = document.documentElement.style
    const prevOverscroll = html.overscrollBehavior
    html.overscrollBehavior = 'none'
    return () => {
      html.overscrollBehavior = prevOverscroll
      Object.assign(b, prev)
      window.scrollTo(0, y)
    }
  }, [open])

  // Phones: the sheet starts at the top of the visible area (iOS shifts it when the keyboard opens)
  // and always reaches the bottom of the screen, so the keyboard and its accessory bar sit on top of
  // the sheet, never over the page. The results list gets bottom padding equal to whatever the
  // keyboard covers, plus 120px: iOS browsers float a toolbar (about 71px in Chrome) above the
  // keyboard that visualViewport doesn't report, and the last result must clear it.
  const sheetRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const vv = window.visualViewport
    if (!open || !vv) return
    const sync = () => {
      const el = sheetRef.current
      if (!el) return
      const covered = Math.max(0, window.innerHeight - vv.height - vv.offsetTop)
      el.style.setProperty('--vvt', `${vv.offsetTop}px`)
      el.style.setProperty('--kb', `${covered}px`)
    }
    sync()
    vv.addEventListener('resize', sync)
    vv.addEventListener('scroll', sync)
    return () => {
      vv.removeEventListener('resize', sync)
      vv.removeEventListener('scroll', sync)
    }
  }, [open])

  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active])

  function close() {
    setOpen(false)
    setQuery('')
    inputRef.current?.blur()
  }

  function go(r: SearchResult) {
    close()
    router.push(r.url)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') close()
    else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter' && results[active]) {
      e.preventDefault()
      go(results[active])
    }
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 transition-opacity duration-200',
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      )}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 touch-none bg-black/70" onClick={close} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Buscar productos"
        ref={sheetRef}
        className="absolute inset-x-0 top-[var(--vvt,0px)] flex h-lvh flex-col overflow-hidden overscroll-none bg-white font-sans text-ink md:inset-auto md:top-[min(195px,22vh)] md:left-1/2 md:h-auto md:max-h-[min(570px,calc(100dvh-min(195px,22vh)))] md:w-[575px] md:-translate-x-1/2 md:rounded-[18px] md:shadow-[0_20px_40px_rgba(0,0,0,0.2)]"
      >
        {/* Phones: full-screen sheet with a title bar */}
        <div className="relative flex h-14 shrink-0 touch-none items-center justify-center px-2 md:hidden">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Cerrar búsqueda"
            onClick={close}
            className="absolute top-1/2 left-2 size-11 -translate-y-1/2"
          >
            <X className={`size-6 ${LUCIDE_STROKE_MD_24_CLASS}`} />
          </Button>
          <p className="font-heading text-[20px] leading-[28px]">Buscar Productos</p>
        </div>
        <div className="mx-4 mt-1 mb-3 flex h-[52px] shrink-0 touch-none items-center gap-3 rounded-xl bg-white px-4 inset-ring inset-ring-ink/20 md:m-0 md:h-14 md:rounded-none md:px-5 md:py-3 md:inset-ring-0">
          <Search className={`size-[18px] shrink-0 ${LUCIDE_STROKE_MD_CLASS}`} aria-hidden="true" />
          <input
            ref={inputRef}
            tabIndex={open ? 0 : -1}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Buscar producto, línea o uso…"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            aria-label="Buscar producto, línea o uso"
            className="h-8 min-w-0 flex-1 bg-transparent font-sans text-base text-ink outline-none placeholder:text-ink/60"
          />
          {query && (
            <button
              type="button"
              aria-label="Borrar búsqueda"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              className="hit-target cursor-pointer text-ink"
            >
              <XCircle className="size-[18px] fill-ink text-white" />
            </button>
          )}
        </div>
        {results.length === 0 && <div aria-hidden className="flex-1 touch-none md:hidden" />}
        {results.length > 0 && (
          <ul
            ref={listRef}
            className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain border-[#eeeeee] pb-[calc(var(--kb,0px)+120px+env(safe-area-inset-bottom))] md:pb-0 md:-mt-px md:flex-initial md:border-t"
          >
            {results.map((r, i) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  onClick={(e) => {
                    e.preventDefault()
                    go(r)
                  }}
                  onPointerDown={() => router.prefetch(r.url)}
                  onMouseMove={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  className={cn(
                    'relative flex items-center gap-3.5 px-4 py-4 no-underline md:px-5',
                    i === active && 'bg-[#212123]/6'
                  )}
                >
                  {r.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={r.image}
                      alt=""
                      onError={(e) => {
                        if (r.fallbackImage && e.currentTarget.src !== location.origin + r.fallbackImage)
                          e.currentTarget.src = r.fallbackImage
                      }}
                      className="size-[59px] flex-none rounded-[10px] bg-sand object-cover md:size-[65px]"
                    />
                  )}
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="truncate font-sans text-[15px] leading-[1.4] md:text-[17px]">
                      {highlight(r.title, query).map((p, k) =>
                        p.match ? (
                          <strong key={k} className="font-heading font-normal">
                            {p.text}
                          </strong>
                        ) : (
                          p.text
                        )
                      )}
                    </h3>
                    <p className="line-clamp-2 font-sans text-[13px] leading-[1.3] text-[#6e6e6c] md:text-[14px]">
                      {highlight(r.description, query).map((p, k) =>
                        p.match ? (
                          <strong key={k} className="font-heading-lf font-normal text-ink">
                            {p.text}
                          </strong>
                        ) : (
                          p.text
                        )
                      )}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
