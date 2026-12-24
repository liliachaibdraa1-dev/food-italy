// Trzy krótkie teksty o produkcie z danych (`guide` w data/regions): co go wyróżnia w tym regionie, historia, po czym poznać
// dobry. Wspólne dla dużej karty miejsca (regions/flat/card.ts) i książki stolicy (map/city-book.ts); karta dania ma własny układ (panel.ts).
import './dish-about.css';
import type { DishEntry } from './data';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const ABOUT = { special: 'What makes it special here', history: 'History', good: 'Quality: how to spot a good one' } as const;

export function aboutHtml(d: DishEntry) {
  const g = d.guide;
  const rows = (Object.keys(ABOUT) as (keyof typeof ABOUT)[]).flatMap((k) => (g?.[k] ? [`<dt>${ABOUT[k]}</dt><dd>${esc(g[k])}</dd>`] : []));
  return rows.length ? `<dl class="dish-about">${rows.join('')}</dl>` : '';
}
