# barracamaciel.com

A static copy of the Framer-published site, hosted on Vercel. There is no build step: Vercel serves the folder as is.

- Every page, including the CMS product pages, is the HTML Framer published.
- Every file Framer served from its CDN is copied into this repo and served by this Vercel project at `https://www.barracamaciel.com/`:
  - `images/`, `assets/`, `sites/`, `modules/`, `cms/`, `third-party-assets/`: files from `framerusercontent.com`
  - `m/`: the icon modules from `framer.com/m/`
  - `framerstatic/`: the Inter fonts from `app.framerstatic.com`
  - `_scaled/<size>/`: the downscaled image versions Framer served for `?scale-down-to=<size>`
  - `_cdn/a/` and `_cdn/w/`: the AVIF/WebP files Framer's image CDN sends browsers instead of the original PNG/JPG, picked from the browser's `Accept` header (`a` = AVIF-capable, `w` = WebP-only). `vercel.json` routes `/images/...` to them the same way; anything else still gets the original file. Some original PNGs contain a grey shape that only shows in the original format, so these must stay.
- In the pages and scripts, `https://framerusercontent.com/` became `https://www.barracamaciel.com/` (it was `https://bmaciel-pv.vercel.app/` until the domain moved here). The two are the same length, so the binary CMS data files keep every byte offset. Pages on any address (`*.vercel.app` previews too) load their files from www.barracamaciel.com.
- The CMS collections (the `.framercms` files in `cms/`) are unchanged. `api/cms.js` serves the `?range=` byte slices that Framer's CMS code requests, the same way framerusercontent.com did.
- Still loaded from Framer, as on the live Framer site: the analytics script (`events.framer.com`) and the editor bar (`framer.com/edit`).
- Redirects: the 17 QR-code redirects from Framer's site settings (`/qr/001` to `/qr/017`) are in `vercel.json` as 308 permanent redirects, as on Framer. A trailing slash also redirects, and query strings are kept. On Framer, `/qr/005` pointed to `/productos/versaprot/versaprot-autoconsumo`, a page that never existed. It now points to `/productos/versaprot/versaprot`.
- Search engines: every address except `www.barracamaciel.com` and `barracamaciel.com` (for example `*.vercel.app`) gets an `X-Robots-Tag: noindex, nofollow` header on its pages (not on images and other files), set in `vercel.json`. The real domain is indexed as it was on Framer.

## Loading changes made after the copy

- The videos in `assets/` were rewritten with their index (`moov`) at the start of the file (`ffmpeg -c copy -movflags +faststart`), so browsers can show the first frame before the rest downloads. The video and audio data are unchanged. They were renamed (`fs` replaces the first two letters, same length) because files here are cached as immutable: a changed file needs a new name.
- `assets/posters/` holds a still of each video's first frame (`.v2`: the hero at 1080×1920 as AVIF with a WebP fallback, the others at 720×1280 WebP; the home page preloads the hero's). A `<style data-poster>` block before `</head>` in every page shows it behind the video until the video's first frame paints.
- The same `<style data-poster>` block keeps two things visible before Framer's scripts load, which Framer otherwise renders invisible until then: the home page hero (`.framer-1pxdvny`, so its fade-in entrance no longer plays) and the product image slideshows (`section[style*="list-style-type"]`).
- The home hero's fade-in now runs as a CSS animation (`bm-hero-in`, matching Framer's spring: 30 px rise, 0.1 s delay), so it starts when the page appears instead of after the scripts load; Framer's own animation of it is overridden.
- Icons: Framer draws each icon with a script that loads after everything else. The `<style data-poster>` block also holds a copy of each icon (taken from the fully loaded pages at desktop, tablet and phone widths), shown as a background only while the icon's slot has no `<svg>` yet (`:not(:has(svg))`). If an icon changes in Framer, these copies need to be taken again.

## Previews

Push any branch other than `main` (the standing one is `staging`) and Vercel builds a preview of it at its own URL; only `main` updates www.barracamaciel.com. Pages normally load their files from www.barracamaciel.com, so on preview builds `tools/preview-swap.mjs` (the `buildCommand`) rewrites that address to the branch's own preview address (`barracamaciel-git-<branch>-matias-6486.vercel.app`) first. Open previews at that branch address: each preview address has its own Vercel sign-in, so a deployment-specific URL would not load the files; on production it does nothing. Images referenced from the binary CMS data still come from the live site in a preview. Previews are not indexed by search engines (see above) and, with Vercel's default deployment protection, only open for people logged into this Vercel account.

## Lead events

A `<script data-lead-events>` before `</head>` in every page sends Google Analytics events: `whatsapp_click`, `phone_click`, `email_click`, `contact_form_submit` (marked as key events in GA, property Barraca Maciel Web) and `tech_sheet_click` (opening a technical sheet on Google Drive). Each click event carries `link_url`, `link_text` and `page_path`.

## Fixes to the Framer design

- Products page: the "Ver Producto" buttons on the Henoplus and Vitalpro cards linked to the Versaprot page template (`/productos/versaprot/:P8ZTsowv4`, a 404) instead of their own product pages. They now link to `/productos/henoplus/…` and `/productos/vitalpro/…`, in the page's script (`pqHQ…CC3JbZeF.mjs`, renamed) and in its HTML. If the site is ever copied from Framer again, fix the buttons' link in Framer too.

## Buttons: shadcn/ui

Every Framer button on the site (Primary, Secondary, small sizes, text links,
icon-only) is now a shadcn/ui `Button`, styled with the site's exact tokens.

| Framer variant | shadcn |
| --- | --- |
| Primary / Small Primary | `variant="default"` · `size="default"` / `"sm"` |
| Secondary / Small Secondary | `variant="outline"` · `size="default"` / `"sm"` |
| Secondary icon-only | `variant="outline"` · `size="icon"` |
| Link / Small Link | `variant="link"` · `size="default"` / `"sm"` |

Source lives in `tools/ui/` (not served):

- `src/components/ui/button.tsx` — the shadcn Button (cva + `cn`), tokens in `src/styles.css` (Tailwind v4, no preflight).
- `src/components/icons/lucide.tsx` — Lucide icons (same markup as lucide-react), stroke classes from `src/utils/lucideIconStrokeClass.ts` (20px → MD, 16px → SM).
- `src/components/icons/brand.tsx` — WhatsApp / Instagram / Facebook (Lucide has no brand icons).
- `src/framer-button.tsx` — maps Framer's button props (variant, label, icons, link) onto the shadcn Button.

How it's wired: Framer's Button component in `shared-lib.*.mjs` renders
`FramerButton` from `bm-ui.*.mjs`, and every page's HTML contains the exact same
markup (rendered by `tools/ui/ssr.mjs`), so React hydrates without mismatches and
buttons never jump while loading.

To change button styles:

```sh
cd tools/ui && npm i
node build.mjs                # bm-ui.<hash>.mjs + assets/bm-ui.<hash>.css
node patch-sharedlib.mjs      # point Framer's Button at the new bundle
cd ../.. && python3 tools/rename-cascade.py shared-lib.<current>.mjs   # new URLs (immutable cache)
python3 tools/ui/apply_html.py  # CSS link + re-render every button in the HTML
```

Then check for hydration warnings ("Caught a recoverable error") on every page.
