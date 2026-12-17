// Swaps the body of Framer's Button component (K in shared-lib) for the shadcn Button.
import * as acorn from 'acorn'
import fs from 'node:fs'
import path from 'node:path'
const SITE = path.resolve(import.meta.dirname, '../../sites/7kv7slIwTPK6h18Zv5Alqq')
const f = fs.readdirSync(SITE).find((n) => /^shared-lib\.[\w-]+\.mjs$/.test(n))
let s = fs.readFileSync(path.join(SITE, f), 'utf8')
const names = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'dist/names.json')))
s = s.replace(/^import\*as BMUI from"\.\/bm-ui\.[\w-]+\.mjs";/, '')
const marker = 'K=j(d(function(e,t){'
const i = s.indexOf(marker); if (i < 0) throw new Error('Button component not found')
const fnStart = s.indexOf('function(e,t){', i)
const ast = acorn.parse(s, { ecmaVersion: 'latest', sourceType: 'module' })
let fn = null
;(function walk(n) { if (!n || typeof n !== 'object' || fn) return; if (n.type === 'FunctionExpression' && n.start === fnStart) { fn = n; return }
  for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v) } })(ast)
const body = 'function(e,t){BMUI.setRuntime({jsx:u,jsxs:p});let P0=Jt(e);return BMUI.FramerButton({variantId:P0.variant,label:P0.TTxnyLF_5,showLabel:P0.ewhxR7fOM,leftIcon:P0.H13AV0Kq9,showLeft:P0.cqVn8zY_I,rightIcon:P0.IOCaLunmc,showRight:P0.kAG7qdjE9,href:P0.aWw_6KcCZ,newTab:P0.tQqXqVioD,style:P0.style,className:P0.className,onClick:P0.PAm0_hLzl?(ev=>{P0.PAm0_hLzl(ev)}):void 0,ref:t,Link:k,As:g.a})}'
s = `import*as BMUI from"./${names.js}";` + s.slice(0, fn.start) + body + s.slice(fn.end)
fs.writeFileSync(path.join(SITE, f), s)
console.log('patched', f)
