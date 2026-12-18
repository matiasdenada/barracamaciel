"""Weekly Search Console report for barracamaciel.com as a branded PDF (Spanish).

Usage (from the repo root):
    python3 tools/seo-report/make_report.py data.json out.pdf

Needs: python3 + playwright with Chromium (pip install playwright && playwright install chromium).
Fonts and logo come from web/public in this repo. See example.json for the data format;
every section is optional, so a run with no Search Console data yet still produces a clean PDF.
"""
import html
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
FONTS = ROOT / 'web/public/fonts'
LOGO = ROOT / 'web/public/brand/logo-wordmark.svg'

INK = '#212123'
MINT = '#d2f5bf'
CREAM = '#f7f6f0'
CREAM_DARK = '#eeece3'
SAGE = '#c6cfc6'
GREEN = '#1f6b2a'
RED = '#a23a2a'


def esc(v):
    return html.escape(str(v)) if v is not None else '—'


def fmt_num(v, decimals=0):
    if v is None:
        return '—'
    s = f'{v:,.{decimals}f}'
    # Spanish formatting: 1.234,5
    return s.replace(',', 'X').replace('.', ',').replace('X', '.')


def delta(cur, prev, *, lower_is_better=False, pct=False, decimals=0):
    """Change vs previous period as a small colored label."""
    if cur is None or prev is None:
        return ''
    diff = cur - prev
    if abs(diff) < 1e-9:
        return '<span class="d same">= sin cambio</span>'
    good = diff < 0 if lower_is_better else diff > 0
    sign = '+' if diff > 0 else '−'
    if pct:
        txt = f'{sign}{fmt_num(abs(diff), 1)} pp'
    elif prev:
        txt = f'{sign}{fmt_num(abs(diff), decimals)} ({sign}{fmt_num(abs(diff) / abs(prev) * 100, 0)}%)'
    else:
        txt = f'{sign}{fmt_num(abs(diff), decimals)}'
    return f'<span class="d {"up" if good else "down"}">{txt}</span>'


def kpis(d):
    cur, prev = d.get('totals', {}), d.get('previous_totals', {})
    cards = [
        ('Clics', fmt_num(cur.get('clicks')), delta(cur.get('clicks'), prev.get('clicks'))),
        ('Impresiones', fmt_num(cur.get('impressions')), delta(cur.get('impressions'), prev.get('impressions'))),
        (
            'CTR promedio',
            (fmt_num(cur.get('ctr'), 1) + '%') if cur.get('ctr') is not None else '—',
            delta(cur.get('ctr'), prev.get('ctr'), pct=True),
        ),
        (
            'Posición promedio',
            fmt_num(cur.get('position'), 1),
            delta(cur.get('position'), prev.get('position'), lower_is_better=True, decimals=1),
        ),
    ]
    return '<div class="kpis">' + ''.join(
        f'<div class="kpi"><div class="kl">{k}</div><div class="kv">{v}</div><div class="kd">{dl}</div></div>'
        for k, v, dl in cards
    ) + '</div>'


def table(title, rows, cols, note=None, empty='Sin datos esta semana.'):
    head = ''.join(f'<th class="{c.get("cls", "")}">{c["label"]}</th>' for c in cols)
    if rows:
        body = ''
        for r in rows:
            cls = ' class="hl"' if r.get('highlight') else ''
            body += f'<tr{cls}>' + ''.join(
                f'<td class="{c.get("cls", "")}">{c["fmt"](r.get(c["key"]))}</td>' for c in cols
            ) + '</tr>'
    else:
        body = f'<tr><td colspan="{len(cols)}" class="empty">{empty}</td></tr>'
    n = f'<p class="note">{esc(note)}</p>' if note else ''
    return f'<section><h2>{title}</h2><table><thead><tr>{head}</tr></thead><tbody>{body}</tbody></table>{n}</section>'


def move(v):
    if v is None or v == 0:
        return '<span class="d same">=</span>'
    # positions: negative change = moved up
    return f'<span class="d {"up" if v < 0 else "down"}">{"▲" if v < 0 else "▼"} {fmt_num(abs(v), 1)}</span>'


def build_html(d):
    font_faces = ''.join(
        f"@font-face{{font-family:'{fam}';src:url('{(FONTS / f).as_uri()}') format('opentype');}}"
        for fam, f in [
            ('Scala', 'scala-sans-regular-lf.otf'),
            ('ScalaBold', 'scala-sans-bold-lf.otf'),
            ('ScalaSC', 'scala-sans-bold-sc.otf'),
        ]
    )
    status = d.get('status_message')
    status_html = f'<div class="status">{esc(status)}</div>' if status else ''

    summary = d.get('summary') or []
    summary_html = (
        '<section class="summary"><h2>Resumen</h2><ul>' + ''.join(f'<li>{esc(s)}</li>' for s in summary) + '</ul></section>'
        if summary
        else ''
    )

    q_cols = [
        {'label': 'Búsqueda', 'key': 'query', 'fmt': esc},
        {'label': 'Clics', 'key': 'clicks', 'fmt': fmt_num, 'cls': 'n'},
        {'label': 'Impresiones', 'key': 'impressions', 'fmt': fmt_num, 'cls': 'n'},
        {'label': 'Posición', 'key': 'position', 'fmt': lambda v: fmt_num(v, 1), 'cls': 'n'},
        {'label': 'Cambio', 'key': 'position_change', 'fmt': move, 'cls': 'n'},
    ]
    p_cols = [
        {'label': 'Página', 'key': 'page', 'fmt': esc},
        {'label': 'Clics', 'key': 'clicks', 'fmt': fmt_num, 'cls': 'n'},
        {'label': 'Impresiones', 'key': 'impressions', 'fmt': fmt_num, 'cls': 'n'},
        {'label': 'Posición', 'key': 'position', 'fmt': lambda v: fmt_num(v, 1), 'cls': 'n'},
    ]
    has_perf = bool(d.get('totals'))
    perf = ''
    if has_perf:
        perf = (
            kpis(d)
            + table(
                'Principales búsquedas',
                d.get('queries', []),
                q_cols,
                note='Resaltadas: búsquedas sobre usos y animales (destete, recría, engorde, tambo…), las que apuntan los nuevos títulos.',
            )
            + table('Páginas de productos', d.get('pages', []), p_cols)
        )

    idx = d.get('indexing') or {}
    idx_rows = ''.join(f'<tr><td>{esc(k)}</td><td class="n">{esc(v)}</td></tr>' for k, v in idx.items())
    idx_html = (
        f'<section><h2>Indexación y estado</h2><table><tbody>{idx_rows}</tbody></table></section>' if idx_rows else ''
    )

    sug = d.get('suggestions') or []
    sug_html = (
        '<section class="sug"><h2>Próximos pasos sugeridos</h2><ol>' + ''.join(f'<li>{esc(s)}</li>' for s in sug) + '</ol></section>'
        if sug
        else ''
    )

    return f"""<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
{font_faces}
@page {{ size: A4; margin: 12mm 0 16mm; }}
@page :first {{ margin-top: 0; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: 'Scala', sans-serif; color: {INK}; font-size: 10.5pt; line-height: 1.45; }}
.page {{ padding: 0; }}
header {{ background: {MINT}; padding: 14mm 16mm 10mm; display: flex; justify-content: space-between; align-items: flex-end; }}
header img {{ height: 22mm; }}
header .t {{ text-align: left; }}
header .eyebrow {{ font-family: 'ScalaSC'; font-size: 10pt; letter-spacing: .02em; }}
header h1 {{ font-family: 'Scala'; font-weight: normal; font-size: 24pt; line-height: 1.15; margin: 1mm 0 1mm; }}
header .range {{ font-size: 10.5pt; }}
main {{ padding: 8mm 16mm 0; }}
h2 {{ font-family: 'ScalaBold'; font-size: 13pt; margin: 0 0 3mm; }}
section {{ margin: 0 0 8mm; break-inside: avoid; }}
.status {{ background: {CREAM_DARK}; border-radius: 3mm; padding: 4mm 5mm; margin: 0 0 7mm; }}
.summary ul {{ margin: 0; padding-left: 5mm; }}
.summary li {{ margin: 0 0 1.5mm; }}
.kpis {{ display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin: 0 0 8mm; }}
.kpi {{ background: {CREAM}; border-radius: 3mm; padding: 4mm; }}
.kl {{ font-size: 9pt; color: #535353; }}
.kv {{ font-family: 'ScalaBold'; font-size: 20pt; line-height: 1.2; margin: 1mm 0; }}
.d {{ font-size: 9pt; }}
.d.up {{ color: {GREEN}; }} .d.down {{ color: {RED}; }} .d.same {{ color: #6e6e6c; }}
table {{ width: 100%; border-collapse: collapse; }}
th {{ text-align: left; font-family: 'ScalaBold'; font-weight: normal; font-size: 9pt; color: #535353; border-bottom: 1px solid {SAGE}; padding: 1.5mm 2mm; }}
td {{ border-bottom: 1px solid #ebebe6; padding: 1.8mm 2mm; vertical-align: top; }}
.n {{ text-align: right; white-space: nowrap; }}
tr.hl td {{ background: {CREAM}; }}
tr.hl td:first-child {{ font-family: 'ScalaBold'; }}
td.empty {{ color: #6e6e6c; text-align: center; padding: 5mm; }}
.note {{ font-size: 8.5pt; color: #6e6e6c; margin: 2mm 0 0; }}
.sug ol {{ margin: 0; padding-left: 5mm; }}
.sug li {{ margin: 0 0 2mm; }}
</style></head><body><div class="page">
<header><div class="t"><div class="eyebrow">Reporte semanal</div>
<h1>Búsqueda de Google</h1><div class="range">{esc(d.get('period_label'))}</div></div><img src="{LOGO.as_uri()}"></header>
<main>{status_html}{summary_html}{perf}{idx_html}{sug_html}</main>
</div></body></html>"""


def main():
    data = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding='utf-8'))
    out = pathlib.Path(sys.argv[2]).resolve()
    html_path = out.with_suffix('.html')
    html_path.write_text(build_html(data), encoding='utf-8')
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.goto(html_path.as_uri())
        pg.wait_for_timeout(300)
        footer = (
            '<div style="width:100%;font-size:7.5pt;color:#6e6e6c;padding:0 16mm;display:flex;justify-content:space-between;'
            'font-family:sans-serif"><span>www.barracamaciel.com · Datos de Google Search Console · Generado '
            + html.escape(str(data.get('generated_label', '')))
            + '</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'
        )
        pg.pdf(
            path=str(out),
            format='A4',
            print_background=True,
            prefer_css_page_size=True,
            display_header_footer=True,
            header_template='<span></span>',
            footer_template=footer,
        )
        b.close()
    print(out)


if __name__ == '__main__':
    main()
