#!/usr/bin/env python3
"""Give changed .mjs modules new names, then every module/page that imports them,
until nothing references an old name. Needed because /sites/ is served with
immutable caching: a changed file must have a new URL, and so must its importers.
Usage: tools/rename-cascade.py <changed module filename> [...]"""
import os, re, sys, secrets, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'sites/7kv7slIwTPK6h18Zv5Alqq')
mods = {f for f in os.listdir(SITE) if f.endswith('.mjs')}
texts = {f: open(os.path.join(SITE, f), encoding='utf-8').read() for f in mods}
def newname(f):
    m = re.match(r'^(.*)\.([\w-]{8})\.mjs$', f)
    return f'{m.group(1)}.{secrets.token_urlsafe(6)[:8]}.mjs' if m else None
queue, renamed = list(sys.argv[1:]), {}
while queue:
    f = queue.pop()
    if f in renamed: continue
    n = newname(f)
    if not n: print('cannot rename', f); continue
    renamed[f] = n
    for g, t in texts.items():
        if g not in renamed and g != f and re.search(r'[./"`\']' + re.escape(f) + r'[`"\']', t):
            queue.append(g)
# rewrite contents and file names
for f in mods:
    t = texts[f]
    for o, n in renamed.items(): t = t.replace(o, n)
    texts[f] = t
for f, t in texts.items():
    target = renamed.get(f, f)
    open(os.path.join(SITE, target), 'w', encoding='utf-8').write(t)
    if target != f: os.remove(os.path.join(SITE, f))
for h in subprocess.check_output(['git', 'ls-files', '*.html'], cwd=ROOT).decode().split():
    p = os.path.join(ROOT, h); t = open(p, encoding='utf-8').read(); t2 = t
    for o, n in renamed.items(): t2 = t2.replace(o, n)
    if t2 != t: open(p, 'w', encoding='utf-8').write(t2)
print(len(renamed), 'modules renamed')
for o, n in sorted(renamed.items()): print(' ', o, '->', n)
