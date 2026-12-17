import json, re, os, subprocess
import pathlib
R = str(pathlib.Path(__file__).resolve().parents[1])
S = R + '/sites/7kv7slIwTPK6h18Zv5Alqq/'
src = json.load(open(S + 'searchIndex-4TIwPH9Cx5SX.json'))

LINES = {
 'dasein': ('Daseín', 'Alimento premium para terneros de carne y de leche.'),
 'versaprot': ('Versaprot', 'Para bovinos adultos y terneros de razas de carne. Aporta proteínas, vitaminas y minerales.'),
 'bovigrand': ('Bovigrand', 'Para mantenimiento y/o engorde de bovinos en general.'),
 'henoplus': ('Henoplus', 'Para terneros de razas de carne y de leche. Formulado con fibra natural de pasturas.'),
 'vitalpro': ('Vitalpro', 'Para terneros de razas de carne.'),
}
SYN = 'alimento racion raciones balanceado concentrado nutricion ganado bovino bovinos vacuno vaca vacas'
EXTRA = {'dasein': 'tambo guachera', 'henoplus': 'tambo guachera fardo', 'versaprot': 'suplemento proteico nucleo', 'bovigrand': 'feedlot corral novillos exportacion', 'vitalpro': 'recria'}

def entry(url, title, desc, keywords, p):
    return {'version': 1, 'url': url, 'title': title, 'description': desc, 'keywords': keywords,
            'h1': [title], 'h2': [], 'h3': [], 'h4': [], 'h5': [], 'h6': [], 'p': p, 'codeblock': []}

THUMBS = json.load(open(R + '/tools/search_thumbs.json'))
out = {}
for url, v in src.items():
    if not url.startswith('/productos/'):
        continue
    line = url.split('/')[2]
    p = v['p']
    a = p.index('Chatea con Nosotros') + 1; b = p.index('Obtener Asesoriamento')
    chunk = p[a:b]
    tags = [x for x in chunk if x in ('Suministro Diario', 'Autoconsumo')]
    prot = next(x for x in chunk if 'rote' in x)
    rest = [x for x in chunk if x not in tags and x != prot]
    para, body = rest[0], rest[1:]
    title = v['h2'][0].replace('ViItalpro', 'Vitalpro')
    if line == 'vitalpro': title += ' ' + tags[0]
    pct = prot.split('%')[0].strip()
    desc = f"{pct}% proteína · {' y '.join(tags)}. {para}"
    lname, ldesc = LINES[line]
    kw = ' '.join([lname, ' '.join(tags), prot, EXTRA[line]])
    body = body + [ldesc, SYN]
    out[url] = entry(url, title, desc, kw, body)

home = src['/']['p']
out['/productos'] = dict(variant='all', **entry('/productos', 'Todos los productos',
    'Las cinco líneas: Daseín, Versaprot, Bovigrand, Henoplus y Vitalpro, más fórmulas a medida.',
    'productos catalogo lineas formulas a medida personalizados',
    [src['/productos']['p'][4]] + [f'{n} {d}' for n, d in LINES.values()]))
out['/'] = entry('/', 'Inicio · Barraca Maciel',
    'Empresa familiar con más de 50 años en nutrición animal en Uruguay.',
    'nosotros empresa familiar historia trayectoria mision vision valores certificado certificacion ministerio mgap '
    'habilitacion buenas practicas planta testimonios clientes opiniones contacto whatsapp telefono email direccion florida uruguay',
    [x for x in home[4:17] if x not in ('Contáctanos', 'Ver Nuestros Productos')])

name = 'searchIndex-bmSmart0004.json'
for k in out: out[k]['image'] = THUMBS.get(k, '')
json.dump(out, open(S + name, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'entries ->', name)
for k, e in out.items():
    print(k, '|', e['title'], '|', e['description'][:90])
