/** Motyw strony z data-style na <html> (docs/STYL.md). Dla kolorów, których nie da się wziąć z tokenów CSS: płótna i atrybuty SVG. */
export const DOLCE = typeof document !== 'undefined' && document.documentElement.dataset.style === 'dolcevita';

/** Spłowiałe kolory rysunku z kolorami wpisanymi w SVG (nasycenie × 0,62, jaśniej o 20%), jak winiety c-* w theme-dolcevita.css. */
export const soften = (svg: string) => (!DOLCE ? svg : svg.replace(/#([0-9a-f]{6})\b/gi, (_, h: string) => {
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  if (Math.max(...c) < 70) return `#${h}`; // kontur zostaje ciemny
  const mid = (Math.max(...c) + Math.min(...c)) / 2;
  return '#' + c.map((v) => { const t = mid + (v - mid) * 0.62; return Math.round(t + (255 - t) * 0.2).toString(16).padStart(2, '0'); }).join('');
}));

/** Kolor rysunku sprowadzony do gamy rysunków dań (dolce-dishes.ts): biel papieru, tusz i kilka spłowiałych pasteli. */
export function pastel(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  if (l < 0.17) return '#1a1a1a';
  if (l > 0.9 || (s < 0.14 && l > 0.8)) return '#fffdf8';
  if (s < 0.14) return l > 0.55 ? '#dcd7cc' : '#a39d92';
  const h = 60 * (hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4);
  if (h < 18 || h > 335) return l > 0.62 ? '#e6bfb0' : l > 0.3 ? '#d49a84' : '#a9705f';
  if (h < 38) return l > 0.78 ? '#f5ead3' : l > 0.6 ? '#e4d3b4' : l > 0.42 ? '#dcb878' : '#b3937f';
  if (h < 62) return l > 0.78 ? '#f5ead3' : l > 0.45 ? '#eed79a' : '#b9b98c';
  if (h < 165) return l > 0.45 ? '#bcc8a5' : '#9fae86';
  if (h < 265) return l > 0.45 ? '#b5ccd0' : '#8fadb3';
  return l > 0.45 ? '#c8abb8' : '#a5849a';
}
/** Winieta miejsca w gamie motywu; kreskę tuszem dokłada theme-dolcevita.css. */
export const vignette = (svg: string) => (!DOLCE ? svg : svg.replace(/#[0-9a-f]{6}\b/gi, (h) => pastel(h)));
