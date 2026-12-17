#!/usr/bin/env python3
"""HTML side of the shadcn button swap (idempotent):
1. point pages at current module names (after tools/rename-cascade.py),
2. link the compiled bm-ui CSS, drop the old outline-button override,
3. keep only the layout rules for the home products buttons,
4. CMS-matching text for the Vitalpro 16 cards,
5. server-render every button with tools/ui/ssr.mjs."""
import os, re, json, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = os.path.join(ROOT, 'sites/7kv7slIwTPK6h18Zv5Alqq')
names = json.load(open(os.path.join(ROOT, 'tools/ui/dist/names.json')))
present = set(os.listdir(SITE))
def current(name):
    if name in present: return name
    base = name.rsplit('.', 2)[0]
    c = [f for f in present if f.startswith(base + '.') and f.endswith('.mjs') and len(f) == len(name)]
    return c[0] if len(c) == 1 else name
link = f'<link rel="stylesheet" href="https://www.barracamaciel.com/assets/{names["css"]}" data-bm-ui>'
keep = ('.framer-wJiH6 .framer-1kp8ake{gap:48px!important}.framer-wJiH6 .framer-1rj4e37-container{display:flex!important;flex-direction:row;gap:16px;height:auto!important}'
        '.framer-wJiH6 .framer-1rj4e37-container>*{height:45px!important;width:auto!important}'
        '@media (max-width:809.98px){.framer-wJiH6 .framer-1rj4e37-container{flex-direction:column;width:100%!important}.framer-wJiH6 .framer-1rj4e37-container>*{width:100%!important}}')
for f in subprocess.check_output(['git', 'ls-files', '*.html'], cwd=ROOT).decode().split():
    p = os.path.join(ROOT, f); h = open(p, encoding='utf-8').read()
    h = re.sub(r'sites/7kv7slIwTPK6h18Zv5Alqq/([\w.-]+\.mjs)', lambda m: 'sites/7kv7slIwTPK6h18Zv5Alqq/' + current(m.group(1)), h)
    h = re.sub(r'<link rel="stylesheet" href="[^"]*/assets/bm-ui\.[\w-]+\.css" data-bm-ui>', '', h)
    h = re.sub(r'<style data-buttons>.*?</style>', '', h)
    h = h.replace('<style data-poster>', link + '<style data-poster>', 1)
    if f == 'index.html':
        h = re.sub(r'<style data-products-ctas>.*?</style>', '<style data-products-ctas>' + keep + '</style>', h, flags=re.S)
    if f == 'productos/index.html':
        # autoconsumo card = fixed CMS text "Vitalpro\u00a016"; suministro-diario card keeps "Vitalpro 16"
        k = h.find('href="./productos/vitalpro/vitalpro-16-autoconsumo"')
        j = h.find('>Vitalpro 16<', k)
        if k > 0 and j > 0: h = h[:j] + '>Vitalpro\u00a016<' + h[j + len('>Vitalpro 16<'):]
    if f == 'productos/vitalpro/vitalpro-16-autoconsumo/index.html':
        h = h.replace('>Vitalpro 16<', '>Vitalpro\u00a016<')
    open(p, 'w', encoding='utf-8').write(h)
# Page-specific styles must be on every page: Framer switches pages in the browser
# (e.g. logo click from /productos) without loading the target page's <head>.
# Their selectors are scoped to each page's root class, so they don't leak.
SHARED = {'data-home-order': 'index.html', 'data-products-ctas': 'index.html', 'data-productos-mobile': 'productos/index.html'}
src = {k: re.search(r'<style %s>.*?</style>' % k, open(os.path.join(ROOT, v), encoding='utf-8').read(), re.S).group(0) for k, v in SHARED.items()}
for f in subprocess.check_output(['git', 'ls-files', '*.html'], cwd=ROOT).decode().split():
    p = os.path.join(ROOT, f); h = open(p, encoding='utf-8').read()
    for k, block in src.items():
        h = re.sub(r'<style %s>.*?</style>' % k, '', h, flags=re.S)
        h = h.replace('<style data-poster>', block + '<style data-poster>', 1)
    open(p, 'w', encoding='utf-8').write(h)
subprocess.check_call(['node', 'ssr.mjs', 'run'], cwd=os.path.join(ROOT, 'tools/ui'))
