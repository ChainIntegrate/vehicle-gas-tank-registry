// Builds demo/index.html, one file that opens with a double click, from demo/src/.
// Refuses the words clients must never see (CLAUDE.md) and any text missing in one language.
"use strict";
const fs = require("node:fs"), path = require("node:path");
const SRC = path.join(__dirname, "..", "demo", "src"), OUT = path.join(__dirname, "..", "demo", "index.html");
const FORBIDDEN = [/block\s*chain/i, /\bchain\b(?!\s*integrate)/i, /on-?chain/i, /lukso/i, /\blyx\b/i, /ethereum/i, /\btoken/i, /\bnft/i, /wallet/i,
  /\bcr[iy]pto/i, /web3/i, /\bmint/i, /smart contract/i, /network fee/i, /\bsafe\b/i, /\bsicur[oa]\b/i, /\bcompliant\b/i];

function problems(strings) {
  const out = [], [a, b] = [Object.keys(strings.it), Object.keys(strings.en)];
  for (const k of a) if (!b.includes(k)) out.push(`missing in English: ${k}`);
  for (const k of b) if (!a.includes(k)) out.push(`missing in Italian: ${k}`);
  const vars = (s) => (s.match(/\{\w+\}/g) || []).sort().join();
  for (const k of a) if (strings.en[k] && vars(strings.it[k]) !== vars(strings.en[k])) out.push(`different values in ${k}`);
  for (const lang of Object.keys(strings)) for (const [k, v] of Object.entries(strings[lang]))
    for (const re of FORBIDDEN) if (re.test(v)) out.push(`forbidden word ${re} in ${lang}.${k}`);
  return out;
}
function build() {
  const bad = problems(require(path.join(SRC, "strings.js")));
  if (bad.length) throw new Error(bad.join("\n"));
  const read = (f) => fs.readFileSync(path.join(SRC, f), "utf8");
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>TankTrace · Demo</title>
<style>
${read("style.css")}</style>
</head>
<body>
<div id="app"></div>
<script>
${["rules.js", "strings.js", "app.js"].map(read).join("\n").replace(/<\/script/gi, "<\\/script")}</script>
</body>
</html>
`;
}
module.exports = { build, problems, OUT };
if (require.main === module) { fs.writeFileSync(OUT, build()); console.log("demo/index.html built"); }
