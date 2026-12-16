// Vercel build step (vercel.json "buildCommand").
//
// Pages load their files from https://www.barracamaciel.com/. On a preview
// deployment that would show the branch's pages with the live site's files,
// so for previews (and only previews) this rewrites that address to the
// branch's own preview address, in the text files. Production builds change nothing.
//
// The binary CMS data files (.framercms) are left alone: their byte offsets
// must not change. Images referenced from CMS data therefore come from the
// live site in a preview.
import fs from "node:fs";
import path from "node:path";

const env = process.env.VERCEL_ENV;
if (env !== "preview") {
  console.log(`VERCEL_ENV=${env ?? "(unset)"}: nothing to change`);
  process.exit(0);
}
// The branch's own fixed address (barracamaciel-git-<branch>-....vercel.app):
// it stays the same across builds of a branch, and it is the address to open,
// so files share its Vercel sign-in (preview deployments are protected per
// address). Framer's CMS code needs full URLs, so site-relative paths fail.
const host = process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL;
if (!host) {
  console.error("VERCEL_BRANCH_URL is not set; cannot point the preview at itself");
  process.exit(1);
}
const FROM = "https://www.barracamaciel.com/";
const TO = `https://${host}/`;
const TEXT = new Set([".html", ".mjs", ".js", ".json", ".css"]);
const SKIP = new Set([".git", "node_modules", "tools", ".vercel"]);

let files = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (TEXT.has(path.extname(entry.name)) || p.startsWith("m" + path.sep)) {
      const s = fs.readFileSync(p, "utf8");
      if (s.includes(FROM)) {
        fs.writeFileSync(p, s.split(FROM).join(TO));
        files++;
      }
    }
  }
}
walk(".");
console.log(`preview: ${files} files now load from ${TO}`);
