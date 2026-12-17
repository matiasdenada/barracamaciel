// Rewrites every Framer button in the static HTML with the exact markup the
// shadcn Button renders on the client, so hydration matches and nothing jumps.
import fs from 'node:fs'
import path from 'node:path'
import { execSync } from 'node:child_process'

const ROOT = path.resolve(import.meta.dirname, '../..')
const ui = await import(path.join(import.meta.dirname, 'dist/bm-ui.mjs'))

// --- tiny string renderer bound to the same JSX ---
const el = (type, props) => ({ type, props: props || {} })
ui.setRuntime({ jsx: el, jsxs: el })
const VOID = new Set(['path', 'circle', 'line', 'rect', 'polyline', 'polygon'])
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const ATTR = { className: 'class', strokeWidth: 'stroke-width', strokeLinecap: 'stroke-linecap', strokeLinejoin: 'stroke-linejoin', htmlFor: 'for' }
const styleStr = (o) => Object.entries(o).map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}:${v}`).join(';')
function render(n) {
  if (n == null || n === false || n === true) return ''
  if (Array.isArray(n)) return n.map(render).join('')
  if (typeof n === 'string' || typeof n === 'number') return esc(n)
  if (typeof n.type === 'function') return render(n.type(n.props))
  const { children, ref, ...attrs } = n.props
  let a = ''
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false || typeof v === 'function') continue
    const name = ATTR[k] || (k.startsWith('aria') || k.startsWith('data') ? k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()) : k)
    a += ' ' + name + (v === true ? '' : `="${esc(k === 'style' ? styleStr(v) : v)}"`)
  }
  return `<${n.type}${a}>${render(children)}</${n.type}>`
}
// Framer Link stand-in for SSR: put href/target on the child
const Link = ({ href, openInNewTab, children }) => ({ ...children, props: { ...children.props, href, ...(openInNewTab ? { target: '_blank', rel: 'noopener' } : {}) } })

// --- which icon each existing button uses (from the Framer instances) ---
const NAME_TO_ID = { 'Link / Default': 'NkzPUxseb', 'Link / Inverse': 'fBipvlz56', 'Link/ Default Underline': 'bRXqfXR4T', 'Primary / Default': 's6sC9Admh', 'Primary / Inverse': 'okkfvepTd', 'Secondary / Default': 'ZwAZBC7mR', 'Secondary / Default/ Icon only': 'UKw2RLaHk', 'Secondary / Inverse': 'GrxrHfu2X', 'Small Link / Default': 'TlpLlDyFy', 'Small Link / Inverse': 'g1akQpcMp', 'Small Primary / Default': 'gkzTNVciA', 'Small Primary / Inverse': 'VoaQVimUr', 'Small Secondary / Default': 'j66KskKjI', 'Small Secondary / Inverse': 'qjF6oI_VE' }
const WA = ['Contáctanos', 'Chatea con Nosotros', 'Consultanos', 'Obtener Asesoriamento']
function icons(id, label, href) {
  if (WA.includes(label)) return { left: 'WhatsappLogo' }
  if (label === 'Llamanos') return { left: 'Phone' }
  if (label === 'Buscar Según tus Necesidades') return { left: 'MagnifyingGlass' }
  if (label === 'Ver Ficha Técnica') return { right: 'ArrowUpRight' }
  if (label === 'Todos los Productos') return { right: 'ArrowRight' }
  if (!label) {
    if (id === 'UKw2RLaHk') return { left: 'Phone' }
    if (id === 's6sC9Admh') return { left: 'WhatsappLogo' }
    if (/instagram/.test(href)) return { right: 'InstagramLogo' }
    if (/facebook/.test(href)) return { right: 'FacebookLogo' }
    return {}
  }
  if (['ZwAZBC7mR', 'TlpLlDyFy', 'j66KskKjI'].includes(id)) return { right: 'ArrowRight' }
  return {}
}
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, '&')
const attr = (tag, n) => { const m = tag.match(new RegExp(`\\s${n}="([^"]*)"`)); return m ? unesc(m[1]) : undefined }

export function transform(html) {
  let count = 0, unknown = new Set()
  html = html.replace(/<(a|button)\s[^>]*data-slot="button"[^>]*>[\s\S]*?<\/\1>/g, (whole) => {
    const open = whole.slice(0, whole.indexOf('>') + 1)
    const sm = whole.match(/<span>([\s\S]*?)<\/span>/)
    const label = sm ? unesc(sm[1]) : ''
    const href = attr(open, 'href'), target = attr(open, 'target'), rel = attr(open, 'rel'), st = attr(open, 'style') || ''
    const style = {}
    if (/(^|;)\s*height:\s*100%/.test(st)) style.height = '100%'
    if (/(^|;)\s*width:\s*100%/.test(st)) style.width = '100%'
    const left = attr(open, 'data-icon-left'), right = attr(open, 'data-icon-right')
    const noLink = label === 'Buscar Según tus Necesidades' // opens the search in place: a <button>
    const id = attr(open, 'data-framer-variant')
    if (!id) return whole
    count++
    let h = render(ui.FramerButton({ variantId: id, label, leftIcon: left, showLeft: !!left, rightIcon: right, showRight: !!right, style: Object.keys(style).length ? style : undefined, Link, As: 'a', href: noLink ? undefined : href, onClick: noLink ? () => {} : undefined, newTab: target === '_blank' }))
    if (rel && !/\srel=/.test(h)) h = h.replace('<a ', `<a rel="${esc(rel)}" `)
    return h
  })
  const out = html.replace(/<a\s[^>]*data-framer-name="([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (whole, name) => {
    let id = NAME_TO_ID[name]
    if (/>Todos los Productos</.test(whole)) id = 's6sC9Admh' // home products CTA is now the default (primary) button
    if (!id) { unknown.add(name); return whole }
    const open = whole.slice(0, whole.indexOf('>') + 1)
    const pm = whole.match(/<p\b[^>]*>([\s\S]*?)<\/p>/)
    const label = pm ? unesc(pm[1].replace(/<[^>]+>/g, '')).trim() : ''
    const href = attr(open, 'href'), target = attr(open, 'target'), rel = attr(open, 'rel')
    const st = attr(open, 'style') || ''
    const style = {}
    if (/(^|;)\s*height:\s*100%/.test(st)) style.height = '100%'
    if (/(^|;)\s*width:\s*100%/.test(st)) style.width = '100%'
    const ic = icons(id, label, href || '')
    const vnode = ui.FramerButton({ variantId: id, label, leftIcon: ic.left, showLeft: !!ic.left, rightIcon: ic.right, showRight: !!ic.right, style: Object.keys(style).length ? style : undefined, Link, As: 'a', href, newTab: target === '_blank' })
    let h = render(vnode)
    if (label === 'Todos los Productos') {
      // its sibling, added in the home page module, rendered here too so the server HTML matches
      h += '<!--/$-->' + render(ui.FramerButton({ variantId: 'ZwAZBC7mR', label: 'Buscar Según tus Necesidades', leftIcon: 'MagnifyingGlass', showLeft: true, style: Object.keys(style).length ? style : undefined, Link, As: 'a', onClick: () => {} }))
    }
    if (rel && !/\srel=/.test(h)) h = h.replace('<a ', `<a rel="${esc(rel)}" `)
    count++
    return h
  })
  // A <button> (no link) has no Framer Link around it, so no <!--$--> boundary of its own:
  // keep it right after the previous button's boundary instead of inside one.
  const fixed = out.replace(/(<!--\/\$-->)(?:<!--\$-->)?(<button data-slot="button"[^>]*>[\s\S]*?<\/button>)<!--\/\$-->/g, '$1$2')
  return { out: fixed, count, unknown: [...unknown] }
}

if (process.argv[2] === 'run') {
  const files = execSync('git ls-files "*.html"', { cwd: ROOT }).toString().trim().split('\n')
  let total = 0
  for (const f of files) {
    const p = path.join(ROOT, f)
    const { out, count, unknown } = transform(fs.readFileSync(p, 'utf8'))
    fs.writeFileSync(p, out); total += count
    if (unknown.length) console.log(f, 'unknown:', unknown)
  }
  console.log('buttons rewritten:', total)
}
