// Framer's CMS runtime fetches slices of its .framercms data files as
// `<file>?range=a-b,c-d` (inclusive byte ranges, concatenated, HTTP 200).
// framerusercontent.com did that server-side; this function does the same
// for the copies under /cms/.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(process.cwd(), "cms");

module.exports = (req, res) => {
  const url = new URL(req.url, "http://x");
  const rel = url.searchParams.get("path") || "";
  const range = url.searchParams.get("range") || "";
  const file = path.normalize(path.join(ROOT, rel));
  if (!file.startsWith(ROOT + path.sep) || !file.endsWith(".framercms") || !fs.existsSync(file)) {
    res.statusCode = 404;
    return res.end("Not found");
  }
  const data = fs.readFileSync(file);
  let body = data;
  if (range) {
    const parts = [];
    for (const r of range.split(",")) {
      const m = /^(\d+)-(\d+)$/.exec(r.trim());
      if (!m || +m[1] > +m[2] || +m[2] >= data.length) {
        res.statusCode = 416;
        return res.end("Bad range");
      }
      parts.push(data.subarray(+m[1], +m[2] + 1));
    }
    body = Buffer.concat(parts);
  }
  res.setHeader("Content-Type", "application/javascript");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=604800, immutable");
  res.end(body);
};
