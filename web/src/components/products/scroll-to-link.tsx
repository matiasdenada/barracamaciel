'use client'

// In-page anchor that scrolls smoothly (only this link; the site keeps instant scrolling elsewhere).
export function ScrollToLink({ target, ...props }: { target: string } & React.ComponentProps<'a'>) {
  return (
    <a
      href={`#${target}`}
      {...props}
      onClick={(e) => {
        const el = document.getElementById(target)
        if (!el) return
        e.preventDefault()
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        history.replaceState(history.state, '', `#${target}`)
      }}
    />
  )
}
