// Builds the shadcn button bundle + CSS into the site with content-hashed names
// (the site serves these paths with immutable caching).
import { build } from 'esbuild'
import { execSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '../..')
const SITE = path.join(ROOT, 'sites/7kv7slIwTPK6h18Zv5Alqq')
const hash = (b) => createHash('sha256').update(b).digest('base64url').slice(0, 8)

const r = await build({
  entryPoints: [path.join(import.meta.dirname, 'src/framer-button.tsx')],
  bundle: true, format: 'esm', minify: true, write: false, target: 'es2020',
  jsx: 'automatic', jsxImportSource: 'bm',
  alias: { 'bm/jsx-runtime': path.join(import.meta.dirname, 'src/jsx-runtime.ts') },
  legalComments: 'none'
})
const js = r.outputFiles[0].contents
fs.mkdirSync(path.join(import.meta.dirname, 'dist'), { recursive: true })
fs.writeFileSync(path.join(import.meta.dirname, 'dist/bm-ui.mjs'), js)

execSync(`npx @tailwindcss/cli -i src/styles.css -o dist/bm-ui.css --minify`, { cwd: import.meta.dirname, stdio: 'inherit' })
const css = fs.readFileSync(path.join(import.meta.dirname, 'dist/bm-ui.css'))

for (const f of fs.readdirSync(SITE)) if (/^bm-ui\.[\w-]{8}\.mjs$/.test(f)) fs.rmSync(path.join(SITE, f))
for (const f of fs.readdirSync(path.join(ROOT, 'assets'))) if (/^bm-ui\.[\w-]{8}\.css$/.test(f)) fs.rmSync(path.join(ROOT, 'assets', f))
const jsName = `bm-ui.${hash(js)}.mjs`, cssName = `bm-ui.${hash(css)}.css`
fs.writeFileSync(path.join(SITE, jsName), js)
fs.writeFileSync(path.join(ROOT, 'assets', cssName), css)
fs.writeFileSync(path.join(import.meta.dirname, 'dist/names.json'), JSON.stringify({ js: jsName, css: cssName }))
console.log(jsName, js.length, 'bytes;', cssName, css.length, 'bytes')
