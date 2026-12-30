// Installable app: after `vite build` writes dist/sw.js from scripts/sw.js with the list of files kept on the phone.
// core = what the three pages load at start; extra = remaining code and drawings, downloaded only by the installed app.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..'), dist = join(root, 'dist'), BASE = process.env.BASE_PATH ?? '/';
const pages = ['', 'drinks/', 'seasons/'];
const html = pages.map((p) => readFileSync(join(dist, p, 'index.html'), 'utf8'));
const linked = html.flatMap((h) => [...h.matchAll(/(?:src|href)="[^"]*\/(assets\/[^"]+)"/g)].map((m) => m[1]));
const core = [...new Set([...linked, ...readdirSync(join(dist, 'data')).map((f) => `data/${f}`), 'manifest.webmanifest', 'icons/icon-192.png'])];
const extra = readdirSync(join(dist, 'assets')).map((f) => `assets/${f}`).filter((f) => !core.includes(f));
const hash = createHash('sha256');
for (const f of [...pages.map((p) => `${p}index.html`), ...core, ...extra]) hash.update(f).update(readFileSync(join(dist, f)));
const version = hash.update(readFileSync(join(root, 'scripts/sw.js'))).digest('hex').slice(0, 12);
const js = readFileSync(join(root, 'scripts/sw.js'), 'utf8').replace('/*CONFIG*/', `const BASE = ${JSON.stringify(BASE)}, VERSION = '${version}', PAGES = ${JSON.stringify(pages)}, CORE = ${JSON.stringify(core)}, EXTRA = ${JSON.stringify(extra)};`);
writeFileSync(join(dist, 'sw.js'), js);
const mb = (xs: string[]) => (xs.reduce((n, f) => n + statSync(join(dist, f)).size, 0) / 1048576).toFixed(1);
console.log(`app: version ${version}, core ${core.length} files (${mb(core)} MB), extra ${extra.length} files (${mb(extra)} MB)`);
