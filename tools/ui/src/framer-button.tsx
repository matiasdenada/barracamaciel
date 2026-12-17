import { Button } from './components/ui/button'
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone, Search } from './components/icons/lucide'
import { IconFacebook, IconInstagram, IconWhatsapp } from './components/icons/brand'
import { LUCIDE_STROKE_MD_CLASS, LUCIDE_STROKE_SM_CLASS } from './utils/lucideIconStrokeClass'

export { setRuntime } from './jsx-runtime'

type Variant = 'default' | 'outline' | 'link'
type Size = 'default' | 'sm' | 'icon'

// Framer Button variant ids → shadcn variant + size
const VARIANTS: Record<string, [Variant, Size]> = {
  s6sC9Admh: ['default', 'default'], // Primary / Default
  okkfvepTd: ['default', 'default'], // Primary / Inverse
  gkzTNVciA: ['default', 'sm'], // Small Primary / Default
  VoaQVimUr: ['default', 'sm'], // Small Primary / Inverse
  ZwAZBC7mR: ['outline', 'default'], // Secondary / Default
  GrxrHfu2X: ['outline', 'default'], // Secondary / Inverse
  UKw2RLaHk: ['outline', 'icon'], // Secondary / Default/ Icon only
  j66KskKjI: ['outline', 'sm'], // Small Secondary / Default
  qjF6oI_VE: ['outline', 'sm'], // Small Secondary / Inverse
  NkzPUxseb: ['link', 'default'], // Link / Default
  fBipvlz56: ['link', 'default'], // Link / Inverse
  bRXqfXR4T: ['link', 'default'], // Link/ Default Underline
  TlpLlDyFy: ['link', 'sm'], // Small Link / Default
  g1akQpcMp: ['link', 'sm'] // Small Link / Inverse
}

function Icon({ name, small }: { name?: string; small: boolean }) {
  const lucide = small ? `size-4 ${LUCIDE_STROKE_SM_CLASS}` : `size-5 ${LUCIDE_STROKE_MD_CLASS}`
  const brand = small ? 'size-4' : 'size-5'
  switch (name) {
    case 'ArrowRight':
      return <ArrowRight className={lucide} />
    case 'ArrowUpRight':
      return <ArrowUpRight className={lucide} />
    case 'ArrowLeft':
      return <ArrowLeft className={lucide} />
    case 'MagnifyingGlass':
      return <Search className={lucide} />
    case 'Phone':
      return <Phone className={lucide} />
    case 'WhatsappLogo':
      return <IconWhatsapp className={brand} />
    case 'InstagramLogo':
      return <IconInstagram className={brand} />
    case 'FacebookLogo':
      return <IconFacebook className={brand} />
    default:
      return null
  }
}

export interface FramerButtonProps {
  variantId: string
  label?: string
  showLabel?: boolean
  leftIcon?: string
  showLeft?: boolean
  rightIcon?: string
  showRight?: boolean
  href?: string
  newTab?: boolean
  style?: Record<string, unknown>
  className?: string
  onClick?: (e: unknown) => void
  ref?: unknown
  // environment: Framer's Link (routing, smooth scroll) and the element to render
  Link?: any
  As?: any
}

export function FramerButton(p: FramerButtonProps) {
  let [variant, size] = VARIANTS[p.variantId] ?? (['default', 'default'] as [Variant, Size])
  const label = size === 'icon' || p.showLabel === false ? '' : (p.label ?? '')
  // shadcn buttons take an icon on either side, whatever the variant
  const left = p.showLeft ? p.leftIcon : undefined
  const right = p.showRight ? p.rightIcon : undefined
  if (!label && variant !== 'link' && (left ? 1 : 0) + (right ? 1 : 0) === 1) size = 'icon'
  const small = size === 'sm' && variant !== 'link'
  // icon-only text links (footer social icons) keep their original 16×41 footprint
  const iconLink = variant === 'link' && !label ? 'h-[41px] w-4 [&_svg]:-mx-0.5' : undefined

  // no link but a click action → a real <button> (e.g. "Buscar Según tus Necesidades" opens the search in place)
  const isLink = !!p.href || !p.onClick
  const button = (
    <Button
      as={isLink ? (p.As ?? 'a') : 'button'}
      type={isLink ? undefined : 'button'}
      ref={p.ref as any}
      variant={variant}
      size={size}
      className={[iconLink, p.className].filter(Boolean).join(' ') || undefined}
      style={p.style as any}
      onClick={p.onClick as any}
      aria-label={!label ? (left || right) : undefined}
      data-icon-left={left}
      data-icon-right={right}
      data-framer-variant={p.variantId}
    >
      {left ? <Icon name={left} small={small} /> : null}
      {label ? <span>{label}</span> : null}
      {right ? <Icon name={right} small={small} /> : null}
    </Button>
  )
  if (!p.Link || !isLink) return button
  const L = p.Link
  return (
    <L
      href={p.href}
      openInNewTab={p.newTab}
      smoothScroll={true}
      motionChild={true}
      nodeId="s6sC9Admh"
      scopeId="zIwM3GZOC"
    >
      {button}
    </L>
  )
}
