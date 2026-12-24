/** Motyw strony z data-style na <html> (docs/STYL.md). Dla kolorów, których nie da się wziąć z tokenów CSS: płótna i atrybuty SVG. */
export const DOLCE = typeof document !== 'undefined' && document.documentElement.dataset.style === 'dolcevita';

/** Wysokość kafla fali (szerokość 26). */
export const WAVE_H = DOLCE ? 24 : 12;
/** Fala na kaflu 26 × WAVE_H (mapa kraju, plansze, mapa win): w motywie rzadkie drobne ptaszki jak na morzach Quattrocenta. */
export const WAVE = DOLCE ? 'M3 5q3.6 4.2 6 .4q1.8 3.4 4.6-.8M16 17q3.6 4.2 6 .4q1.8 3.4 4.6-.8' : 'M0 8q6.5-6 13 0t13 0';

/** Spłowiałe kolory rysunku z kolorami wpisanymi w SVG (nasycenie × 0,62, jaśniej o 20%), jak winiety c-* w theme-dolcevita.css. */
export const soften = (svg: string) => (!DOLCE ? svg : svg.replace(/#([0-9a-f]{6})\b/gi, (_, h: string) => {
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  if (Math.max(...c) < 70) return `#${h}`; // kontur zostaje ciemny
  const mid = (Math.max(...c) + Math.min(...c)) / 2;
  return '#' + c.map((v) => { const t = mid + (v - mid) * 0.62; return Math.round(t + (255 - t) * 0.2).toString(16).padStart(2, '0'); }).join('');
}));
