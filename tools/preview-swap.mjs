// Vercel build step (vercel.json "buildCommand").
//
// Pages load their files from https://www.barracamaciel.com/. On a preview
// deployment that would show the branch's pages with the live site's files,
// so for previews (and only previews) this rewrites that address to the
// address of the preview being viewed, in the text files. Production builds change nothing.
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
// Site-relative ("/sites/...", "/images/..."): files then come from whichever
// preview address is open, so they share its Vercel sign-in (preview
// deployments are protected, per address).
const FROM = "https://www.barracamaciel.com/";
const TO = "/";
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
