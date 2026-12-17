'use client'

import { useState } from 'react'

import { ArrowRight, Check } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { site } from '@/content/site'
import { LUCIDE_STROKE_MD_CLASS } from '@/utils/lucideIconStrokeClass'
import { cn } from '@/lib/utils'

const field =
  'w-full rounded-md bg-white px-4 py-[13.5px] font-sans-lf text-[18px] leading-[27px] text-ink shadow-[inset_0_0_0_1px_transparent] outline-none placeholder:text-black/50 focus:shadow-[inset_0_0_0_1px_var(--color-ink)]'

// Same form and Formspark endpoint as the Framer site.
export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, boolean>>({})

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>
    const next = {
      name: !data.name?.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email ?? ''),
      message: !data.message?.trim()
    }
    setErrors(next)
    if (Object.values(next).some(Boolean)) return
    setState('sending')
    try {
      await fetch(`https://submit-form.com/${site.formsparkId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      })
      setState('sent')
      window.dispatchEvent(new CustomEvent('bm:contact-form-submit'))
    } catch {
      setState('error')
    }
  }

  return (
    <form onSubmit={onSubmit} method="POST" noValidate className="grid h-[391px] grid-rows-[auto_1fr_auto] gap-4">
      <div className="grid gap-4">
        <input name="name" type="text" placeholder="Tu Nombre" className={cn(field, 'h-[54px]', errors.name && 'shadow-[inset_0_0_0_1px_#ee4444]')} />
        <input name="email" type="email" placeholder="Email" className={cn(field, 'h-[54px]', errors.email && 'shadow-[inset_0_0_0_1px_#ee4444]')} />
      </div>
      <textarea name="message" placeholder="Mensaje" className={cn(field, 'resize-y', errors.message && 'shadow-[inset_0_0_0_1px_#ee4444]')} />
      <Button type="submit" disabled={state === 'sending' || state === 'sent'} className="w-full disabled:opacity-100">
        {state === 'sent' ? (
          <>
            <Check className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
            <span>Mensaje enviado</span>
          </>
        ) : (
          <>
            <span>{state === 'sending' ? 'Enviando…' : 'Enviar'}</span>
            <ArrowRight className={`size-5 ${LUCIDE_STROKE_MD_CLASS}`} />
          </>
        )}
      </Button>
    </form>
  )
}
