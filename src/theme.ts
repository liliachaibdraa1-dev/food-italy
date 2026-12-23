/** Motyw strony z data-style na <html> (docs/STYL.md). Dla kolorów, których nie da się wziąć z tokenów CSS: płótna i atrybuty SVG. */
export const DOLCE = typeof document !== 'undefined' && document.documentElement.dataset.style === 'dolcevita';

/** Spłowiałe kolory rysunku z kolorami wpisanymi w SVG (nasycenie × 0,62, jaśniej o 20%), jak winiety c-* w theme-dolcevita.css. */
export const soften = (svg: string) => (!DOLCE ? svg : svg.replace(/#([0-9a-f]{6})\b/gi, (_, h: string) => {
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  if (Math.max(...c) < 70) return `#${h}`; // kontur zostaje ciemny
  const mid = (Math.max(...c) + Math.min(...c)) / 2;
  return '#' + c.map((v) => { const t = mid + (v - mid) * 0.62; return Math.round(t + (255 - t) * 0.2).toString(16).padStart(2, '0'); }).join('');
}));
