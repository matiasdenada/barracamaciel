# barracamaciel.com

A static copy of the Framer-published site, hosted on Vercel. There is no build step: Vercel serves the folder as is.

- Every page, including the CMS product pages, is the HTML Framer published.
- Every file Framer served from its CDN is copied into this repo and served from the site's own domain:
  - `images/`, `assets/`, `sites/`, `modules/`, `cms/`, `third-party-assets/`: files from `framerusercontent.com`
  - `m/`: the icon modules from `framer.com/m/`
  - `framerstatic/`: the Inter fonts from `app.framerstatic.com`
  - `_scaled/<size>/`: the downscaled image versions Framer served for `?scale-down-to=<size>`
- In the pages and scripts, `https://framerusercontent.com/` became `https://bmaciel-pv.vercel.app/`. The two are the same length, so the binary CMS data files keep every byte offset.
- The CMS collections (the `.framercms` files in `cms/`) are unchanged. `api/cms.js` serves the `?range=` byte slices that Framer's CMS code requests, the same way framerusercontent.com did.
- Still loaded from Framer, as on the live Framer site: the analytics script (`events.framer.com`) and the editor bar (`framer.com/edit`).

Because asset URLs are absolute (`https://bmaciel-pv.vercel.app/...`), a `*.vercel.app` preview only loads them correctly once the domain points at Vercel.
- Search engines: every address except `www.barracamaciel.com` and `barracamaciel.com` (for example `*.vercel.app`) gets an `X-Robots-Tag: noindex, nofollow` header, set in `vercel.json`. The real domain is indexed as it was on Framer.
