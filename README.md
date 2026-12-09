# barracamaciel.com

A static copy of the Framer-published site, hosted on Vercel. There is no build step: Vercel serves the folder as is.

- Every page, including the CMS product pages, is the HTML Framer published.
- Every file Framer served from its CDN is copied into this repo and served by this Vercel project at `https://bmaciel-pv.vercel.app/`:
  - `images/`, `assets/`, `sites/`, `modules/`, `cms/`, `third-party-assets/`: files from `framerusercontent.com`
  - `m/`: the icon modules from `framer.com/m/`
  - `framerstatic/`: the Inter fonts from `app.framerstatic.com`
  - `_scaled/<size>/`: the downscaled image versions Framer served for `?scale-down-to=<size>`
  - `_cdn/a/` and `_cdn/w/`: the AVIF/WebP files Framer's image CDN sends browsers instead of the original PNG/JPG, picked from the browser's `Accept` header (`a` = AVIF-capable, `w` = WebP-only). `vercel.json` routes `/images/...` to them the same way; anything else still gets the original file. Some original PNGs contain a grey shape that only shows in the original format, so these must stay.
- In the pages and scripts, `https://framerusercontent.com/` became `https://bmaciel-pv.vercel.app/`. The two are the same length, so the binary CMS data files keep every byte offset. Because the files always come from that address, the site works on any address that serves it: `*.vercel.app` links and `www.barracamaciel.com` alike. Keep `bmaciel-pv.vercel.app` assigned to this project's production branch. (To serve the files from `www.barracamaciel.com` instead, once the domain points here, swap the address back: it is also 30 characters.)
- The CMS collections (the `.framercms` files in `cms/`) are unchanged. `api/cms.js` serves the `?range=` byte slices that Framer's CMS code requests, the same way framerusercontent.com did.
- Still loaded from Framer, as on the live Framer site: the analytics script (`events.framer.com`) and the editor bar (`framer.com/edit`).
- Redirects: the 17 QR-code redirects from Framer's site settings (`/qr/001` to `/qr/017`) are in `vercel.json` as 308 permanent redirects, as on Framer. A trailing slash also redirects, and query strings are kept. On Framer, `/qr/005` pointed to `/productos/versaprot/versaprot-autoconsumo`, a page that never existed. It now points to `/productos/versaprot/versaprot-terneros`, the only Versaprot product sold as Autoconsumo (the same page as `/qr/006`).
- Search engines: every address except `www.barracamaciel.com` and `barracamaciel.com` (for example `*.vercel.app`) gets an `X-Robots-Tag: noindex, nofollow` header on its pages (not on images and other files), set in `vercel.json`. The real domain is indexed as it was on Framer.
