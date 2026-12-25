// Najlepsze adresy na każdy produkt (data/best/NN-region.json): do pięciu, od najwyżej ocenionego, z powodem i źródłem.
// Kolejność wynika z wyróżnień (TIERS), nie z ocen Google: tych nie wolno zapisywać w plikach strony (google-places.ts).
import { TIERS, type BestFile } from './schema';

const files = import.meta.glob<BestFile>('../data/best/*.json', { eager: true, import: 'default' });
const byRegion = new Map(Object.values(files).map((f) => [f.region, f]));
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const MARK: Record<(typeof TIERS)[number], string> = {
  prize: 'Prize winner', snail: 'Slow Food top mark 2027', guides: 'In the restaurant guides', press: 'Recommended by food writers', menu: 'On the menu',
};
const site = (u: string) => new URL(u).hostname.replace(/^www\./, '');

/** Listy miejsca `spot` (tag planszy) albo pusty tekst. `open`: pierwsza lista rozwinięta. */
export function bestHtml(code: string, spot: string, open = false): string {
  const f = byRegion.get(code), lists = f?.lists.filter((l) => l.spot === spot) ?? [];
  return lists.map((l, i) => {
    return `<details class="best"${open && !i ? ' open' : ''}><summary><span>Best for <b>${esc(l.label)}</b></span><small>${l.places.length} ${l.places.length > 1 ? 'places' : 'place'}</small></summary>
      ${l.note ? `<p class="best-note">${esc(l.note)}</p>` : ''}<ol class="best-list">${l.places.map((p) => `<li><p class="eat-name">${esc(p.name)}</p>
        <p class="eat-meta">${esc(p.address)}</p><p class="best-mark">${MARK[p.tier]}</p><p class="best-why">${esc(p.why)}</p>
        <p class="eat-links"><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`${p.name}, ${p.address}, ${f!.town}`)}" target="_blank" rel="noopener">Google Maps and reviews ↗</a>${p.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(site(u))} ↗</a>`).join('')}</p></li>`).join('')}</ol></details>`;
  }).join('');
}
export const hasBest = (code: string) => byRegion.has(code);
export const BEST_RULE = 'How we rank: prizes first, then Slow Food’s top mark, then places in the restaurant guides, then food writers’ picks. Google does not let us copy its ratings, so tap a link to see them.';
