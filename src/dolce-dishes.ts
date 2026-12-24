// Rysunki dań motywu „Dolce Vita”: malowane jak martwa natura, światło z lewej u góry, bez konturu tuszem.
// Motyw rysujemy raz, a danie dobiera do niego kolory (DISHES na dole). Pole 64 × 64.
const T = {
  rosa: '#d9a08a', cotto: '#a8452f', burro: '#e8c25f', ocra: '#c98d3c', salvia: '#7f9150', cielo: '#7ba3b4',
  sabbia: '#d8b987', malva: '#8a4660', cacao: '#6b4029', panna: '#f6e6c6',
};
type Tint = keyof typeof T;
/** ciemna sepia zamiast czerni */
import { city, type CityStyle, type TreeKind } from './city-style';

export const INK = '#4b2b1c';

/** kolor `h` przesunięty ku `to` o `k` */
export const mix = (h: string, to: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * (1 - k) + parseInt(to.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
/** lawowanie akwarelą: od prześwitującego papieru do pełnej barwy; `id` w obrębie jednego obrazka SVG */
export const lit = (id: string, c: string) => `<linearGradient id="${id}" x2=".75" y2="1"><stop stop-color="${mix(c, '#fbf1da', 0.5)}"/><stop offset=".5" stop-color="${mix(c, '#fbf1da', 0.12)}"/><stop offset="1" stop-color="${mix(c, '#5a3420', 0.2)}"/></linearGradient>`;
/** Rysunek piórkiem i akwarelą na jednym kształcie: brzeg drży jak kreska z ręki, sepiowy kontur (`c`: grubość), farba zbiera się przy krawędzi
 *  (`r`: szerokość zacieku) i ma plamy pigmentu (`stain`). Bez oświetlenia i wypukłości. */
export const pen = (id: string, r: number, c: number, wob: number, stain = 0.45) => `<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${wob}" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feColorMatrix in="d" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="a"/><feGaussianBlur in="a" stdDeviation="${r}"/><feColorMatrix values="0 0 0 .44 .62 0 0 0 .5 .55 0 0 0 .54 .5 0 0 0 0 1" result="e"/><feComposite in="d" in2="e" operator="arithmetic" k1="1" result="w"/>
  <feColorMatrix in="n" values="${`${stain} 0 0 0 ${(1.02 - stain / 2).toFixed(3)} `.repeat(3)}0 0 0 0 1" result="p"/><feComposite in="w" in2="p" operator="arithmetic" k1="1"/><feComposite in2="a" operator="in" result="o"/>
  <feMorphology in="a" operator="dilate" radius="${c}"/><feColorMatrix values="0 0 0 0 .29 0 0 0 0 .17 0 0 0 0 .11 0 0 0 .85 0" result="k"/><feMerge><feMergeNode in="k"/><feMergeNode in="o"/></feMerge></filter>`;
/** kreskowanie po stronie cienia, w ramce kształtu: rzadsze ku światłu */
export const HATCH = `<pattern id="hx" width="1" height="1" patternContentUnits="objectBoundingBox"><path d="${[0.1, 0.24, 0.36, 0.47, 0.57, 0.66, 0.74, 0.82, 0.89].map((v) => `M1 ${v}L${(0.42 + v * 0.6).toFixed(2)} 1`).join('')}" stroke="${INK}" stroke-width=".0085" stroke-linecap="round" opacity=".5"/></pattern>`;
/** Pociągnięcia pędzla: ciemniejsze i jaśniejsze smugi na całym rysunku. */
export const brush = (id: string, f: string, k = 0.5) => `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" seed="7"/><feColorMatrix values="${k} 0 0 0 ${1 - k / 2} ${k} 0 0 0 ${1 - k / 2} ${k} 0 0 0 ${1 - k / 2} 0 0 0 0 1" result="n"/><feComposite in="SourceGraphic" in2="n" operator="arithmetic" k1="1"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
const DEFS = Object.entries(T).map(([k, c]) => lit(k, c)).join('') + lit('w', '#f3e8d3') + pen('v', 1.5, 0.32, 1.3) + pen('q', 0.9, 0.24, 0.9) + HATCH + brush('b', '.09 .2', 0.3)
  + '<filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="1.8"/></filter>';

const el = (cx: number, cy: number, rx: number, ry = rx) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
/** namalowany kształt; `h` = 0: płaska powierzchnia albo drobiazg, bez kreskowania */
const S = (d: string, t: Tint, h = 1.6) => `<path d="${d}" fill="url(#${t})" filter="url(#${h ? 'v' : 'q'})"/>${h ? `<path d="${d}" fill="url(#hx)"/>` : ''}`;
/** porcelana, krem, mozzarella */
const W = (d: string) => `<path d="${d}" fill="url(#w)" filter="url(#q)"/>`;
/** cień w zagłębieniu: miękka sepia */
const L = (d: string) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width=".9" opacity=".5"/>`;
/** ziarna, pieprz */
const dots = (...p: [number, number][]) => `<path d="${p.map(([x, y]) => el(x, y, 0.8)).join('')}" fill="${INK}" opacity=".7"/>`;
const at = (x: number, y: number, r: number, s: string, k = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;

const leaf = (x: number, y: number, r = 0, k = 1, t: Tint = 'salvia') => at(x, y, r, S('M0 0C2-6 8-8 14-5C11 1 6 3 0 0Z', t, 0.8) + L('M0 0Q6-3 11-4'), k);
const PLATE = W(el(32, 44, 28, 11)) + L(el(32, 43, 21, 7.2));
const bowl = (soup: Tint, inside = '') => W('M7 31C7 46 17 55 32 55S57 46 57 31Z') + W('M24 55H40L41 58H23Z') + S(el(32, 31, 25, 7.5), soup, 0) + L(el(32, 31, 21.500, 5.500)) + inside;
const STEAM = L('M26 18q-3-4 0-7t0-7M34 18q-3-4 0-7t0-7');

type Motif = (a: Tint, b: Tint) => string;
const M: Record<string, Motif> = {
  spaghetti: (a, b) => PLATE + S('M11 42C9 36 15 33 17 30C18 24 25 23 28 21C34 18 42 20 45 25C50 27 50 31 52 34C56 38 54 42 51 44C44 49 19 49 11 42Z', a) + L('M14 41C20 33 33 30 47 38M12 38C22 28 38 27 51 37M19 45C24 37 38 35 46 45M27 47C32 41 41 41 49 44M18 31C27 25 38 25 46 32M24 24C32 22 40 24 45 29M16 35C15 41 22 45 30 46M50 33C52 39 44 42 37 41M20 29C18 36 25 40 33 39') + S('M21 27C22 19 28 16 33 17C39 15 45 20 44 26C40 31 25 32 21 27Z', b) + L('M27 23q3-2 6 0M35 26q2-2 5-1') + leaf(33, 18, -25, 0.85),
  fascio: (a, b) => S('M22 6H42L38 32L43 58H21L26 32Z', a) + L('M26 6L30 32L25 58M30 6L31.500 32L29.500 58M34 6L32.500 32L34.500 58M38 6L34 32L39 58') + S('M23 28H41V36H23Z', b, 0),
  vongole: (a, b) => M.spaghetti(a, 'panna') + [[17, 38, -20], [44, 40, 15], [31, 46, 0]].map(([x, y, r]) => at(x, y, r, S('M-6 3C-6-4 6-4 6 3C3 5-3 5-6 3Z', b, 0.8) + L('M0-2V4M-3-1L-2 4M3-1L2 4'))).join(''),
  zuppa: (a, b) => bowl(a, S('M21 31C22 27 29 27 30 31C28 34 23 34 21 31Z', b, 0) + leaf(34, 32, 0, 0.7)) + STEAM,
  legumi: (a, b) => bowl(a, [[18, 31], [25, 28.5], [32, 30], [39, 28.5], [46, 31], [28, 33.5], [37, 33.5]].map(([x, y]) => S(el(x, y, 3.2, 2.2), b, 0)).join('')),
  pescezuppa: (a, b) => bowl(a, at(24, 29, -8, S('M-7 3C-7-5 7-5 7 3C3 5-3 5-7 3Z', b, 0) + L('M0-3V4M-4-1L-2 4M4-1L2 4')) + S('M36 31C38 21 48 20 50 26C47 24 43 27 43 32Z', 'rosa', 0) + L('M39 27l5 2M42 24l4 2.500')),
  risotto: (a, b) => PLATE + S('M13 43C15 33 24 29 32 29S49 33 51 43C44 48 20 48 13 43Z', a) + L('M20 40l3-1M26 35l3 1M34 34l3-1M41 39l3 1M30 41l3 0M24 44l2-1M37 44l3-1') + S(el(32, 31, 5, 2.6), b, 0),
  polenta: (a, b) => PLATE + S('M13 43C15 35 24 32 32 32S49 35 51 43C44 48 20 48 13 43Z', a) + S('M21 35C20 28 27 24 32 25C39 23 45 28 43 35C38 39 26 39 21 35Z', b) + L('M26 31q3-3 6 0M34 33q3-3 6 0'),
  ravioli: (a, b) => PLATE + [[20, 38, -14], [43, 38, 12], [32, 29, 0]].map(([x, y, r]) => at(x, y, r, S('M-9-6l3 1 3-1 3 1 3-1 3 1 3-1 1 3-1 3 1 3-1 3-3-1-3 1-3-1-3 1-3-1-3 1-1-3 1-3-1-3Z', a, 1) + S(el(0.5, 0, 4.4, 3), b, 0))).join(''),
  tortellini: (a, b) => PLATE + [[19, 37, -8], [45, 37, 10], [32, 41, 0], [32, 28, 0]].map(([x, y, r]) => at(x, y, r, S('M-7 3C-9-4-3-6 0-10C3-6 9-4 7 3C4 7-4 7-7 3Z', a, 1) + W(el(0, 1.5, 2.6, 2)) + L('M-6-1Q0-5 6-1'))).join('') + leaf(46, 27, -30, 0.7, b),
  orecchiette: (a, b) => PLATE + [[18, 40], [30, 43], [43, 41], [23, 32], [36, 34], [47, 34], [31, 26]].map(([x, y]) => S(`M${x - 6} ${y + 2}a6 5.500 0 0 1 12 0q-6 3-12 0Z`, a, 1) + L(`M${x - 2.5} ${y + 0.5}q2.500-3 5 0`)).join('') + leaf(38, 28, -25, 0.8, b),
  penne: (a, b) => PLATE + [[20, 40, -25], [42, 41, 20], [31, 43, 4], [26, 32, 18], [39, 32, -22]].map(([x, y, r]) => at(x, y, r, S('M-9-3H6L9 3H-6Z', a, 1) + L('M-5 0H6'))).join('') + S('M23 26C25 20 39 20 41 26C37 30 27 30 23 26Z', b) + leaf(31, 22, -15, 0.8),
  gnocchi: (a, b) => PLATE + [[19, 40], [32, 43], [45, 40], [25, 33], [39, 33], [32, 25]].map(([x, y]) => S(el(x, y, 6.6, 5), a, 1) + L(`M${x - 3} ${y - 2}q3 2 6 0M${x - 3.5} ${y + 1}q3.500 2 7 0`)).join('') + leaf(37, 23, -20, 0.8, b),
  lasagne: (a, b) => PLATE + S('M14 26L34 19L51 25V39L31 47L14 40Z', a) + `<path d="M14 26L34 19L51 25L31 33Z" fill="url(#${b})" filter="url(#q)"/>` + L('M31 33V47M14 31l4 0 4 3 5 0 4 4 5-4 5 0 5-4 5-1M14 36l4 0 4 3 5 0 4 3 5-3 5 0 5-4 5-1') + leaf(29, 26, -10, 0.8),
  crespelle: (a, b) => PLATE + [[42, 0], [35, 1], [28, 0]].map(([y]) => S(`M12 ${y}C12 ${y - 6} 40 ${y - 8} 50 ${y - 3}C54 ${y} 50 ${y + 4} 46 ${y + 4}H16C13 ${y + 4} 12 ${y + 2} 12 ${y}Z`, a, 1) + L(`M46 ${y + 1}q3-2 0-3t-4 2`)).join('') + leaf(27, 23, -20, 0.8, b),
  pizza: (a, b) => S(el(32, 32, 27), a) + `<path d="${el(32, 32, 21.5)}" fill="url(#${b})" filter="url(#q)"/>` + W(el(24, 24, 4.6, 3.8)) + W(el(41, 27, 5, 4)) + W(el(27, 41, 5, 4)) + W(el(41, 42, 3.8, 3.2)) + leaf(30, 33, -20, 0.8) + leaf(32, 19, 10, 0.6) + leaf(18, 34, 50, 0.6),
  focaccia: (a, b) => S('M8 24C8 19 11 17 15 17H50C54 17 56 20 56 24V41C56 45 53 47 49 47H14C10 47 8 45 8 41Z', a) + L(el(18, 27, 2.4, 1.6) + el(30, 25, 2.4, 1.6) + el(43, 27, 2.4, 1.6) + el(23, 38, 2.4, 1.6) + el(36, 37, 2.4, 1.6) + el(48, 38, 2.4, 1.6)) + leaf(23, 31, 0, 0.6, b) + leaf(38, 33, -30, 0.6, b) + leaf(13, 40, -20, 0.5, b),
  piadina: (a, b) => S(el(34, 30, 23, 22), a) + S('M6 44C8 30 22 24 40 28C50 31 56 38 57 46C42 54 20 54 6 44Z', b) + L('M12 43C20 35 38 33 50 43') + dots([26, 17], [36, 14], [44, 21], [34, 22], [50, 28]),
  carasau: (a, b) => S(el(32, 36, 27, 15), a) + S(el(32, 30, 27, 15), b) + S(el(32, 24, 27, 15), a) + L('M18 21q4-3 8 0M34 17q5-2 8 1M26 29q5-3 9 0M42 26q4-2 7 0'),
  pane: (a, b) => S('M6 40C4 26 16 15 32 15S60 26 58 40C57 48 48 49 32 49S7 48 6 40Z', a) + `<path d="M20 20C17 27 17 32 20 38C24 32 24 26 20 20ZM33 17C30 25 30 31 33 38C37 31 37 25 33 17ZM46 21C43 28 43 32 45 38C49 33 50 27 46 21Z" fill="url(#${b})" filter="url(#q)"/>`,
  grissini: (a, b) => [[20, -10], [27, -4], [34, 2], [41, 8]].map(([x, r]) => at(x + 2, 34, r, S('M-1.800-28C-1.800-31 1.800-31 1.800-28V8H-1.800Z', a, 1))).join('') + S('M17 34H47L43 58H21Z', b) + L('M19 40H45'),
  panino: (a, b) => S('M9 41H55C55 49 50 52 44 52H20C14 52 9 49 9 41Z', a) + S('M7 38C12 34 17 41 23 37S34 41 40 37S52 41 57 37L56 42H8Z', b, 0) + S('M9 34C9 21 19 14 32 14S55 21 55 34C48 37 16 37 9 34Z', a) + L('M22 21q3-3 7-3'),
  forma: (a, b) => S('M7 26V42C7 49 18 54 32 54S57 49 57 42V26Z', a) + `<path d="${el(32, 26, 25, 10)}" fill="url(#w)" filter="url(#q)"/>` + S('M32 26L49 18.700C54 21 57 23 57 26V42C57 46 52 49 46 51.500L32 26Z', b, 0) + L('M46 34V51M32 26L46 34L57 28') + dots([50, 36], [51, 43], [14, 36], [22, 42]),
  spicchio: (a, b) => S('M6 38L44 18C52 20 57 26 58 34L58 46L6 50Z', a) + L('M6 38L58 34') + `<path d="M18 43q3-3 5 0t4 0M32 40q3 3 6 0M44 43q3-3 7 0M26 47q3-2 5 0" fill="none" stroke="${T[b]}" stroke-width="2.600"/>` + L('M18 43q3-3 5 0t4 0M32 40q3 3 6 0M44 43q3-3 7 0'),
  caciocavallo: (a, b) => S('M32 22C46 24 50 35 48 44C46 54 39 58 32 58S18 54 16 44C14 35 18 24 32 22Z', a) + S('M25 20C23 12 28 9 32 9S41 12 39 20C37 24 27 24 25 20Z', b) + L('M26 21Q32 25 38 21M32 9C31 5 33 4 36 3M22 38C21 45 23 50 27 53'),
  mozzarella: (a, b) => PLATE + S('M15 37C14 25 23 18 32 18S50 25 49 37C45 45 19 45 15 37Z', a) + L('M22 26C24 23 27 22 29 22') + leaf(35, 21, -10, 1, b) + leaf(33, 21, 200, 0.7, b),
  burrata: (a, b) => PLATE + S('M14 38C13 28 22 22 28 21L25 12C29 14 35 14 39 12L36 21C43 22 51 28 50 38C45 45 19 45 14 38Z', a) + S('M27 19H37V22H27Z', b, 0) + L('M24 27C21 30 20 33 20 36M40 27C43 30 44 33 44 36'),
  prosciutto: (a, b) => S('M8 41C4 29 14 17 28 19C38 20 43 27 50 22L57 15L61 19L54 27C49 36 45 51 29 52C18 53 10 49 8 41Z', a) + `<path d="${el(23, 36, 10.5, 9.5)}" fill="url(#${b})" filter="url(#q)"/>` + W(el(23, 36, 3, 2.6)) + L('M42 28C40 35 37 41 33 45'),
  salame: (a, b) => S('M9 47C4 42 7 36 13 31L36 11C43 6 53 9 55 16C56 21 53 25 49 28L25 48C19 53 13 51 9 47Z', a) + L('M54 11l5-5M20 26C23 31 26 34 31 35M32 15C34 21 38 25 43 27') + `<path d="${el(47, 45, 10.5)}" fill="url(#w)" filter="url(#q)"/><path d="${el(47, 45, 8)}" fill="url(#${b})"/>` + W(el(44, 42, 1.6)) + W(el(50, 45, 1.8)) + W(el(45, 49, 1.4)),
  mortadella: (a, b) => S('M10 20H36C48 20 56 27 56 35S48 50 36 50H10Z', a) + `<path d="${el(18, 35, 12, 15)}" fill="url(#${b})" filter="url(#q)"/>` + [[14, 28], [22, 31], [16, 39], [23, 42]].map(([x, y]) => W(el(x, y, 1.9, 2.3))).join('') + L('M40 21C45 27 45 43 40 49'),
  lardo: (a, b) => S('M8 27H56V35H8Z', a) + S('M8 35H56V40H8Z', b, 0) + S('M8 40H56V48H8Z', a) + L('M14 31H28M33 31H50M16 44H40M45 44H52') + leaf(28, 26, -15, 0.9) + leaf(40, 25, -40, 0.6),
  affettato: (a, b) => PLATE + [[20, 36], [44, 36], [32, 41], [32, 29]].map(([x, y]) => S(el(x, y, 10, 6.5), a, 1) + L(`M${x - 6} ${y}q3-3 6 0t6 0`)).join('') + leaf(31, 24, -20, 0.8, b),
  bistecca: (a, b) => S('M7 27C6 14 19 9 32 12C46 8 60 17 58 31C57 41 49 41 44 46C39 53 24 56 16 49C10 43 7 36 7 27Z', a) + `<path d="M11.500 27C11 17 21 13.500 32 16.500C44 13 55 20 54 30C53 37 46 37 41 42.500C36 49 25 51 19 46C14 41 12 34 11.500 27Z" fill="url(#panna)" filter="url(#q)"/><path d="M15 28C15 21 23 18 29 20L29 45C25 47 22 46 20 44C17 40 15 34 15 28ZM36 20C44 17 51 22 50 29C49 34 43 34 39 38L36 42Z" fill="url(#${a})" filter="url(#q)"/>` + L('M19 27q2-3 5-3M41 24q3 0 5 3') + leaf(44, 52, -10, 1, b),
  cotoletta: (a, b) => PLATE + S('M10 37C8 28 18 21 29 23C41 18 54 25 53 35C52 43 40 42 31 44C21 46 12 44 10 37Z', a) + L('M18 32l3-2M26 36l3-1M34 29l3 1M42 34l3-1M24 28l2 1M35 38l3-1') + at(45, 46, 0, S('M-8 0A8 8 0 0 1 8 0Z', b, 0) + L('M0 0V-7M0 0L-5-5M0 0L5-5')),
  involtini: (a, b) => PLATE + [[20, 38, -8], [44, 38, 8], [32, 29, 0]].map(([x, y, r]) => at(x, y, r, S('M-9-5H7C11-5 11 5 7 5H-9C-12 5-12-5-9-5Z', a, 1) + L('M-9-5C-6-5-6 5-9 5M-9-2C-7.500-2-7.500 2-9 2M-13 0H14'))).join('') + leaf(31, 22, -20, 0.8, b),
  stufato: (a, b) => S('M10 30H54V46C54 53 48 56 42 56H22C16 56 10 53 10 46Z', a) + W('M10 34H4V40H10M54 34H60V40H54') + S(el(32, 30, 22, 6.5), b, 0) + W('M19 29C20 24 27 24 28 29C26 32 21 32 19 29ZM34 30C35 25 43 25 44 30C41 33 36 33 34 30Z') + STEAM,
  spiedini: (a, b) => [[20, 0], [32, 0], [44, 0]].map(([x]) => L(`M${x} 6V60`) + [16, 26, 36, 46].map((y, i) => S(`M${x - 4.5} ${y - 4}H${x + 4.5}V${y + 4}H${x - 4.5}Z`, i % 2 ? b : a, 1)).join('')).join(''),
  porchetta: (a, b) => S('M8 31C8 20 16 14 26 14H44C54 14 58 22 58 31S54 50 44 50H26C16 50 8 42 8 31Z', a) + `<path d="${el(24, 32, 16, 18)}" fill="url(#${b})" filter="url(#q)"/>` + L('M24 19C33 20 35 30 32 38C29 45 18 44 16 36C14 28 21 24 26 28C30 31 27 37 23 35M42 14C48 22 48 42 42 50M50 16C54 24 54 40 50 48'),
  pesce: (a, b) => S('M4 33C12 20 30 17 44 29L58 20C55 28 55 37 58 45L44 36C30 48 12 46 4 33Z', a) + S('M23 22C27 15 34 16 37 24C32 21 28 21 23 22Z', b, 0.6) + L('M17 25C20 30 20 36 17 41M25 27q3 5 0 11M31 27q3 5 0 11M37 29q2 4 0 8') + dots([11, 31]),
  sarde: (a, b) => W(el(32, 40, 29, 14)) + [[24, 0], [34, 0], [44, 0]].map(([y]) => S(`M11 ${y}C18 ${y - 7} 34 ${y - 7} 43 ${y - 1}L52 ${y - 5}V${y + 5}L43 ${y + 1}C34 ${y + 7} 18 ${y + 7} 11 ${y}Z`, a, 1) + L(`M18 ${y - 3}q2 3 0 6M26 ${y}H40`) + dots([15, y - 0.5])).join('') + leaf(40, 24, -20, 0.6, b),
  granchio: (a, b) => S('M15 36C15 26 23 22 32 22S49 26 49 36C46 46 18 46 15 36Z', a) + L('M16 40L7 45M18 43L11 51M48 40L57 45M46 43L53 51M27 22V17M37 22V17') + S('M16 29C8 27 6 18 11 11C12 15 14 16 18 13C20 19 19 24 18 27ZM48 29C56 27 58 18 53 11C52 15 50 16 46 13C44 19 45 24 46 27Z', b, 0.8) + L('M25 37Q32 41 39 37') + dots([27, 16], [37, 16]),
  bottarga: (a, b) => S('M10 45C4 35 14 17 30 12C36 10 38 16 33 20C25 27 23 38 19 45C16 49 12 49 10 45Z', a) + S('M27 50C22 40 32 22 48 17C54 15 56 21 51 25C43 32 41 43 37 50C34 54 30 54 27 50Z', a) + L('M15 40C16 31 21 23 27 19M32 45C33 36 38 28 45 24') + S(el(52, 47, 6, 4), b, 0) + S(el(47, 53, 6, 4), b, 0),
  arancino: (a, b) => S('M24 8C34 12 43 24 43 35C43 45 35 50 24 50S5 45 5 35C5 24 14 12 24 8Z', a) + dots([22, 18], [16, 27], [27, 25], [12, 36], [20, 34], [15, 43], [24, 43], [32, 20]) + S('M44 24C52 28 60 37 60 45C60 53 53 57 44 57S28 53 28 45C28 37 36 28 44 24Z', a, 1.200) + `<path d="M44 28C50 31 56 39 56 45C56 51 51 53.500 44 53.500S32 51 32 45C32 39 38 31 44 28Z" fill="url(#w)" filter="url(#q)"/>` + S('M39 45C38 40 43 38 46 40C51 40 51 47 47 49C42 51 39 49 39 45Z', b, 0) + dots([44, 33], [38, 39], [36, 46], [51, 39], [53, 46]),
  olive: (a, b) => PLATE + [[19, 38], [32, 42], [45, 38], [26, 30], [39, 30]].map(([x, y]) => S(el(x, y, 7, 6), a, 1) + dots([x - 2, y - 2], [x + 2, y], [x - 1, y + 3])).join('') + S(el(49, 22, 4, 5), b) + leaf(49, 17, -30, 0.7),
  panzerotto: (a, b) => S('M6 42C6 25 18 15 32 15S58 25 58 42C58 46 6 46 6 42Z', a) + L('M8 41C14 38 50 38 56 41M10 45l2-5M17 46l1-6M25 46V40M32 46V40M39 46V40M47 46l-1-6M54 45l-2-5') + `<path d="${el(27, 28, 3, 2)}${el(40, 26, 2.4, 1.6)}" fill="url(#${b})" filter="url(#q)"/>`,
  taralli: (a, b) => [[21, 24, a], [43, 26, b], [31, 44, a]].map(([x, y, t]) => S(el(x as number, y as number, 12.5, 11), t as Tint) + W(el(x as number, y as number, 4.6, 3.8)) + L(`M${(x as number) - 9} ${(y as number) - 4}q3-4 6-4`)).join(''),
  panettone: (a, b) => S('M12 30H52V57H12Z', b) + L('M12 34H52M12 53H52M18 34V53M25 34V53M32 34V53M39 34V53M46 34V53') + S('M8 29C5 17 17 7 32 7S59 17 56 29C48 33 16 33 8 29Z', a) + L('M22 12C27 14 30 17 32 21C34 17 37 14 42 12') + dots([15, 22], [23, 25], [28, 12], [38, 11], [41, 24], [49, 21], [32, 27]),
  pandoro: (a, b) => S('M22 10L27 14L32 9L37 14L42 10L52 52L45 56L38 53L32 57L26 53L19 56L12 52Z', a) + L('M27 14L26 53M37 14L38 53M32 9V57') + dots([20, 40], [23, 26], [42, 28], [45, 42], [30, 22], [35, 36], [29, 44]) + S('M20 16L22 10L27 14L32 9L37 14L42 10L44 16C38 20 26 20 20 16Z', b, 0),
  ciambella: (a, b) => S('M5 32C5 21 17 14 32 14S59 21 59 32V38C59 47 47 53 32 53S5 47 5 38Z', a) + W(el(32, 30, 10, 5)) + L('M5 33C7 44 18 48 32 48S57 44 59 33') + [[15, 27], [22, 39], [42, 39], [50, 28], [32, 20], [32, 41]].map(([x, y]) => S(el(x, y, 2, 1.500), b, 0)).join(''),
  crostata: (a, b) => S('M7 33V38C7 47 18 52 32 52S57 47 57 38V33Z', a) + `<path d="${el(32, 32, 25, 12.5)}" fill="url(#w)" filter="url(#q)"/><path d="${el(32, 32, 21, 9.5)}" fill="url(#${b})" filter="url(#q)"/>` + `<path d="M17 26L45 39M26 23L52 34M12 32L34 41M47 26L19 39M38 23L12 34M52 32L30 41" stroke="#fffdf8" stroke-width="2.400" fill="none"/>` + L('M17 26L45 39M26 23L52 34M12 32L34 41M47 26L19 39M38 23L12 34M52 32L30 41'),
  sfogliatella: (a, b) => S('M6 44C10 24 24 11 42 12C52 13 58 20 57 28C54 42 34 54 14 51C9 50 6 48 6 44Z', a) + L('M11 47C18 31 31 18 48 14M17 50C24 36 36 24 53 18M26 50C33 40 43 30 56 24M36 47C42 41 49 36 55 32') + dots([20, 28], [28, 20], [37, 17]) + S(el(11, 46, 4, 3), b, 0),
  spirale: (a, b) => S(el(32, 33, 26, 20), a) + `<path d="M32 33C34 30 39 33 37 37C34 42 24 40 24 33C24 25 36 22 43 28C50 35 44 47 31 46C18 46 13 34 19 25" fill="none" stroke="${T[b]}" stroke-width="3.600"/>` + L('M32 33C34 30 39 33 37 37C34 42 24 40 24 33C24 25 36 22 43 28C50 35 44 47 31 46C18 46 13 34 19 25'),
  strudel: (a, b) => S('M7 30C12 20 22 17 30 19L55 27C59 30 58 41 54 44L30 52C18 52 6 44 7 30Z', a) + `<path d="${el(20, 36, 11, 12)}" fill="url(#${b})" filter="url(#q)"/>` + L('M20 28C27 29 27 42 19 42C13 41 14 33 20 34M36 22L33 49M44 25L42 47') + dots([39, 30], [48, 33], [38, 40], [48, 40]),
  seadas: (a, b) => PLATE + S('M12 34C12 25 21 20 32 20S52 25 52 34S43 46 32 46S12 42 12 34Z', a) + L('M15 34C15 27 23 23 32 23S49 27 49 34S41 43 32 43S15 40 15 34Z') + `<path d="M20 29q6 6 12 1t12 3M22 37q6-4 11 0t10-1" fill="none" stroke="${T[b]}" stroke-width="3"/>` + L('M20 29q6 6 12 1t12 3'),
  pardula: (a, b) => S('M32 8L40 17L53 15L51 28L59 36L49 43L46 55L33 51L20 55L16 43L6 36L14 28L12 15L25 17Z', a) + S(el(32, 34, 14.5, 13.5), b) + L('M23 32q4-5 9-5'),
  cannolo: (a, b) => S('M13 41C8 33 12 27 18 24L43 12C50 10 55 20 51 26L25 45C20 48 16 46 13 41Z', a) + L('M20 23C28 28 30 34 28 43M43 12C48 16 50 20 51 26') + S('M9 39C5 34 8 28 14 26C21 29 24 36 21 45C16 48 11 45 9 39Z', 'panna') + S('M46 12C51 8 58 12 58 18C58 23 55 26 51 26C52 20 50 15 46 12Z', 'panna') + S(el(14, 35, 2.6), b, 0) + S(el(54, 17, 2.2), b, 0) + dots([33, 25], [39, 21], [36, 30], [42, 26]),
  cassata: (a, b) => S('M7 29V42C7 49 18 54 32 54S57 49 57 42V29Z', a) + `<path d="${el(32, 28, 25, 10.5)}" fill="url(#w)" filter="url(#q)"/>` + L('M7 36q4 5 8 3t9 4 8 1 8-1 9-4 8-3') + S(el(32, 26, 4, 3), b, 0) + [[19, 26, 20], [45, 26, -20], [25, 33, -30], [39, 33, 30], [32, 20, 0]].map(([x, y, r]) => at(x, y, r, S('M-5 0C-3-3 3-3 5 0C3 2-3 2-5 0Z', x % 2 ? 'salvia' : 'rosa', 0))).join(''),
  torta: (a, b) => S('M8 30L46 17C54 22 57 27 57 32V46L8 48Z', a) + `<path d="M8 30L46 17C54 22 57 27 57 32Z" fill="url(#${b})" filter="url(#q)"/>` + L('M8 37L57 38.500M8 43L57 42.500') + dots([30, 27], [42, 23], [46, 29], [36, 29]),
  tiramisu: (a, b) => S('M12 30L33 22L53 28V43L32 53L12 45Z', 'panna') + `<path d="M12 30L33 22L53 28L32 37Z" fill="url(#${a})" filter="url(#q)"/><path d="M12 36L32 44L53 35V39L32 48L12 40Z" fill="url(#${b})" filter="url(#q)"/>` + L('M32 37V53') + dots([24, 29], [31, 26], [38, 28], [30, 32], [42, 29], [35, 31]),
  baba: (a, b) => S('M22 30H42L46 52C40 57 24 57 18 52Z', a) + S('M17 29C13 17 22 9 32 9S51 17 47 29C42 34 22 34 17 29Z', a) + L('M24 16C27 13 30 13 32 13M25 34L23 53M32 34V55M39 34L41 53') + L(el(32, 55, 26, 4)) + `<path d="M20 47C26 50 38 50 44 47" fill="none" stroke="${T[b]}" stroke-width="3"/>`,
  coppa: (a, b) => W('M14 27H50C50 40 42 46 34 47V55H42V58H22V55H30V47C22 46 14 40 14 27Z') + S('M15 27C13 19 20 16 24 17C25 9 39 9 40 17C45 16 51 19 49 27Z', a) + `<path d="M16 29H48C47 38 41 43 32 44C23 43 17 38 16 29Z" fill="url(#${b})" opacity=".75"/>` + L('M23 21q3-3 6 0M34 17q3-2 5 1') + leaf(33, 11, -30, 0.7),
  maritozzo: (a, b) => S('M7 40C5 26 17 16 32 16S59 26 57 40C54 50 10 50 7 40Z', a) + S('M10 34C16 23 48 23 54 34C48 45 16 45 10 34Z', b) + L('M17 33C24 28 40 28 47 33') + L('M20 21q4-2 8-2'),
  biscotti: (a, b) => [[23, 22, -24], [40, 32, -18], [26, 45, -12]].map(([x, y, r]) => at(x, y, r, S('M-17 3C-18-4-12-8-4-8H8C15-8 18-4 16 1C14 6 8 8 2 8H-9C-14 8-16 7-17 3Z', a) + S('M-8-1C-6-4-2-4 0-1C-2 1-6 1-8-1ZM4 2C6-1 9-1 11 2C9 4 6 4 4 2Z', b, 0))).join(''),
  gianduiotto: (a, b) => [[20, 25], [40, 41]].map(([x, y]) => at(x, y, 0, S('M-15 9L-8-9H6L16 7L10 12H-10Z', a) + L('M-8-9L-4 6L16 7M-4 6L-10 12'))).join('') + S('M42 14L52 10L56 20L46 23Z', b),
  confetti: (a, b) => ([[20, 22, a], [34, 17, 'panna'], [46, 25, b], [27, 34, 'panna'], [41, 38, a], [18, 45, b], [33, 49, 'panna'], [49, 50, 'salvia']] as [number, number, Tint][]).map(([x, y, t], i) => at(x, y, (i * 47) % 90 - 45, S(el(0, 0, 7.5, 5), t, 1) + L('M-4-1.500q2-2 4-2'))).join(''),
  limone: (a, b) => at(0, 0, -18, S('M-6 47C-3 46-2 42 1 38C6 30 14 27 22 28C31 29 37 35 40 42C42 45 45 45 45 48C45 51 41 51 39 54C34 62 27 66 18 65C9 64 3 59 0 53C-2 50-5 50-6 47Z', a) + L('M7 39C11 34 16 32 21 32')) + L('M46 26C47 20 49 16 53 12') + S('M49 18C40 22 30 17 27 8C37 4 46 8 49 18Z', b) + L('M49 18C42 13 35 10 30 9'),
  tartufo: (a, b) => S('M9 35C6 25 14 18 22 18C27 11 38 12 42 18C52 18 58 27 55 36C57 46 47 53 39 50C31 55 21 54 18 49C11 48 7 41 9 35Z', a) + `<path d="M31 29C38 24 49 28 49 36C48 44 37 47 31 42C27 38 27 32 31 29Z" fill="url(#w)" filter="url(#q)"/><path d="M33 34q4-4 7 0t6-1M33 39q3-3 6 0t6-1" fill="none" stroke="${T[b]}" stroke-width="1.800"/>` + L('M16 27q3-3 6-1M15 38q3 0 4 3M25 21q3-1 5 1') + dots([22, 32], [21, 45], [27, 48], [35, 19]),
  pomodoro: (a, b) => S('M32 20C44 14 58 21 57 35C56 48 45 55 32 55S8 48 7 35C6 21 20 14 32 20Z', a) + S('M32 20L22 14L27 21L18 25L28 25L32 33L36 25L46 25L37 21L42 14Z', b, 0.6) + L('M32 19C32 13 33 10 36 7M14 34C14 30 16 27 19 26'),
  sanmarzano: (a, b) => [[23, 32, 10], [42, 34, -8]].map(([x, y, r]) => at(x, y, r, S('M0-16C8-18 11-10 9 1C8 12 4 21 0 23C-4 21-8 12-9 1C-11-10-8-18 0-16Z', a) + S('M0-15L-7-19L-3-14L-7-10L0-12L7-10L3-14L7-19Z', b, 0.5) + L('M0-16V-22M-5-4V4'))).join(''),
  peperoncino: (a, b) => [[-8, 0], [6, 3]].map(([x, y]) => at(x, y, 0, S('M42 16C49 21 46 34 36 43C28 50 17 54 9 53C20 48 27 40 30 30C32 21 35 14 42 16Z', a) + S('M33 18C35 12 45 12 47 19C42 17 38 17 33 18Z', b, 0.5) + L('M41 13C41 9 43 7 46 6M38 24C37 31 33 38 28 42'))).join(''),
  cipolla: (a, b) => S('M32 17C38 25 55 27 55 40C55 50 44 55 32 55S9 50 9 40C9 27 26 25 32 17Z', a) + L('M32 17C22 29 20 44 29 55M32 17C42 29 44 44 35 55M32 17V55M27 56l-2 4M32 56v4M37 56l2 4') + S('M32 18C28 13 27 8 29 4C32 7 33 7 36 3C38 9 36 14 32 18Z', b, 0.6),
  radicchio: (a, b) => S('M32 58C22 50 14 34 15 20C19 24 22 25 24 24C22 16 26 9 32 5C38 9 42 16 40 24C42 25 45 24 49 20C50 34 42 50 32 58Z', a) + `<path d="M32 57V14M32 50C27 42 23 33 21 28M32 50C37 42 41 33 43 28M32 36L28 24M32 36L36 24" fill="none" stroke="#fffdf8" stroke-width="3"/>` + L('M32 57V14M32 50C27 42 23 33 21 28M32 50C37 42 41 33 43 28') + S('M28 56H36L34 61H30Z', b, 0),
  cime: (a, b) => leaf(30, 42, -70, 2.1, a) + leaf(32, 44, -115, 2, a) + leaf(33, 45, -25, 1.8, a) + L('M31 60C32 52 32 47 32 42') + [[24, 14], [33, 9], [42, 17]].map(([x, y]) => S(el(x, y, 4), b, 0.8)).join(''),
  carciofo: (a, b) => W('M29 48H35V61H29Z') + S('M32 7C46 14 55 28 51 40C47 50 17 50 13 40C9 28 18 14 32 7Z', a) + L('M32 7C24 17 24 26 32 31C40 26 40 17 32 7M18 19C16 30 22 38 32 41M46 19C48 30 42 38 32 41M13 33C16 42 23 46 32 47M51 33C48 42 41 46 32 47M24 25C20 31 25 37 32 38C39 37 44 31 40 25') + leaf(35, 55, -15, 0.9, b),
  zafferano: (a, b) => L('M32 60C31 50 32 42 32 36') + S('M32 38C20 34 14 22 18 10C25 13 29 18 32 24C35 18 39 13 46 10C50 22 44 34 32 38Z', a) + S('M32 38C24 28 25 14 32 6C39 14 40 28 32 38Z', a) + `<path d="M32 36C31 27 29 22 26 18M32 36V16M32 36C33 27 35 22 38 18" fill="none" stroke="${T[b]}" stroke-width="2.600"/>` + L('M32 36C31 27 29 22 26 18M32 36V16M32 36C33 27 35 22 38 18') + leaf(32, 58, -30, 1.200) + leaf(32, 58, -140, 1.100),
  liquirizia: (a, b) => [[-20, 18], [0, 30], [18, 44]].map(([r, y]) => at(32, y, r, S('M-24-3.500L22-4.500C25-4 25 4 22 4.500L-24 3.500C-26 2-26-2-24-3.500Z', a) + S(el(22.5, 0, 2.2, 4.3), b, 0) + L('M-18 0H-8M-2-1H8'))).join(''),
  melanzana: (a, b) => S('M20 22C30 14 42 24 50 34C58 46 48 58 36 55C20 51 10 34 20 22Z', a) + S('M13 24C13 15 22 12 29 17C27 21 25 22 26 27C22 25 19 26 17 31C15 29 13 27 13 24Z', b) + L('M17 16C14 13 13 10 14 6M40 28C46 33 49 39 48 45'),
  mela: (a, b) => S('M32 21C40 14 55 18 55 34C55 47 44 58 37 57C34 56 30 56 27 57C20 58 9 47 9 34C9 18 24 14 32 21Z', a) + L('M32 22C32 16 33 11 36 7M24 23C28 26 36 26 40 23M16 33C16 29 18 26 21 25') + leaf(35, 13, 10, 1.2, b),
  pomodorini: (a, b) => L('M32 4C31 20 33 34 32 46M32 14Q24 16 20 20M32 18Q41 18 45 23M32 28Q24 28 20 34M32 32Q41 32 45 37') + [[19, 25, -8], [46, 28, 8], [19, 40, -6], [46, 43, 6], [32, 51, 0]].map(([x, y, r]) => at(x, y, r, S('M0-7.500C6-8 8.500-3 7.500 1.500C6 6 2 7 0 9.500C-2 7-6 6-7.500 1.500C-8.500-3-6-8 0-7.500Z', a, 1.200) + S('M0-7L-5-9.500L-2-6L-4-3L0-5L4-3L2-6L5-9.500Z', b, 0))).join(''),
  struffoli: (a, b) => PLATE + [[14, 39], [23, 42], [32, 43], [41, 42], [50, 39], [18, 32], [27, 34], [37, 34], [46, 32], [23, 25], [32, 26], [41, 25], [28, 18], [37, 18]].map(([x, y], i) => S(el(x, y, 5.200), i % 3 === 1 ? b : a, 0.9)).join('') + dots([18, 30], [32, 41], [37, 32], [28, 16], [46, 30], [23, 40]),
  fico: (a, b) => S('M29 12C28 7 31 5 33 5L36 12C46 19 56 32 52 45C48 57 18 57 13 45C9 32 20 19 29 12Z', a) + S('M31 27C39 27 45 34 44 42C42 50 22 50 20 42C19 34 24 27 31 27Z', b, 0) + dots([28, 35], [34, 33], [38, 38], [26, 41], [32, 40], [36, 44], [30, 45]) + leaf(35, 11, 5, 1, 'salvia'),
  michetta: (a, b) => S('M32 8C44 6 55 14 56 26C62 37 55 50 43 52C36 59 22 58 17 51C7 47 3 34 9 25C11 13 22 6 32 8Z', a) + S(el(32, 32, 7), b, 0) + L('M32 25C30 18 34 14 32 8M38.500 30C45 27 49 29 56 26M36 38C38 44 42 46 43 52M27 37C22 41 21 46 17 51M25.500 30C20 26 14 28 9 25'),
  peperone: (a, b) => S('M31 18C38 11 54 13 55 27C56 42 48 57 40 57C36 57 35 54 32 54S27 58 22 56C13 53 7 39 9 27C11 14 24 12 31 18Z', a) + L('M27 22C22 32 23 44 28 53M38 21C43 32 41 44 37 53') + S('M23 18C26 14 29 14 30 13C30 9 28 7 25 6L29 3C34 5 35 9 35 13C38 14 41 15 43 18C37 21 29 21 23 18Z', b, 0),
  cardo: (a, b) => [[-7, -12], [0, 0], [7, 12]].map(([x, r]) => at(32 + x, 58, r, S('M-3.500 0C-6-16-5-30-2-42H3C5-30 5-16 3.500 0Z', a, 1) + L('M-1-3C-2-16-1-28 0-38M1.500-3C2-16 2-28 1.500-38') + S('M0-40C-8-42-9-50-4-53C-4-50-1-51 0-55C2-51 5-50 6-53C10-49 8-42 0-40Z', b, 0.8))).join('') + L('M20 50Q32 55 44 50M20 53Q32 58 44 53'),
  asparagi: (a, b) => [[-14, -9], [-7, -4], [0, 0], [7, 4], [14, 9]].map(([x, r]) => at(32 + x, 58, r, S('M-3 0V-40C-3-47-1-51 0-53C1-51 3-47 3-40V0Z', a, 0.9) + S('M-3-39C-3-47-1-51 0-53C1-51 3-47 3-39Q0-36-3-39Z', b, 0) + L('M-2-28L1-31M-1-18L2-21'))).join('') + S('M15 37H49V43H15Z', b, 0) + L('M29 37L25 31M35 37L39 31'),
  spiga: (a, b) => [[-7, -15, a], [0, 0, b], [7, 15, a]].map(([x, r, t]) => at(32 + (x as number), 60, r as number, L('M0 0V-50M-6-44L-10-54M6-44L10-54M0-50V-57') + [0, 7, 14, 21].map((k) => S(`M0 ${-22 - k}C-7 ${-22 - k}-8 ${-29 - k}-6 ${-32 - k}C-2 ${-31 - k} 0 ${-27 - k} 0 ${-22 - k}Z`, t as Tint, 0.7) + S(`M0 ${-22 - k}C7 ${-22 - k} 8 ${-29 - k} 6 ${-32 - k}C2 ${-31 - k} 0 ${-27 - k} 0 ${-22 - k}Z`, t as Tint, 0.7)).join(''), 0.95)).join(''),
  aglio: (a, b) => S('M30 6C29 16 28 21 21 26C10 32 6 41 12 49C18 57 46 57 52 49C58 41 54 32 43 26C36 21 35 16 35 6Z', a) + L('M32 22C23 31 21 43 27 54M32 22C41 31 43 43 37 54M30 9H35M22 28C15 35 13 43 18 52M42 28C49 35 51 43 46 52') + L('M27 55l-2 4M32 55v5M37 55l2 4') + leaf(35, 13, 15, 0.8, b),
  basilico: (a, b) => L('M32 60C31 46 33 34 32 20') + [[31, 44, 195, 1.700, a], [33, 44, -15, 1.700, a], [31, 32, 205, 1.600, b], [33, 32, -25, 1.600, b], [32, 22, 235, 1.300, a], [32, 22, -55, 1.300, a]].map(([x, y, r, k, t]) => at(x as number, y as number, r as number, S('M0 0C1-7 9-9 15-1C10 7 2 7 0 0Z', t as Tint, 0.7) + L('M0 0Q6-1 12-1M5-1L7-4M6-1L8 2'), k as number)).join(''),
  zampone: (a, b) => S('M8 40C5 28 15 18 28 19C38 20 43 15 49 10L53 5L57 9L61 7L60 14C58 22 53 28 49 35C43 47 34 54 23 53C15 52 10 48 8 40Z', a) + L('M49 10L55 16M57 9L54 14M43 19Q48 21 50 27') + `<path d="${el(22, 36, 10, 11)}" fill="url(#${b})" filter="url(#q)"/>` + W(el(19, 32, 1.700)) + W(el(25, 36, 1.900)) + W(el(20, 41, 1.600)) + L('M35 26q3 4 1 9M40 24q3 4 1 8'),
  gnoccofritto: (a, b) => [[21, 26, -10, a], [43, 24, 12, b], [32, 43, 2, a]].map(([x, y, r, t]) => at(x as number, y as number, r as number, S('M-13-7C-8-12 8-12 13-7C16-3 16 4 12 8C6 12-6 12-12 8C-16 4-16-3-13-7Z', t as Tint, 1.200) + L('M-7-4Q0-8 7-4M-9 5Q-6 3-3 5M4 3Q7 1 10 3'))).join(''),
  ciliegie: (a, b) => L('M20 38C22 24 30 14 42 7M44 42C46 28 46 16 42 7') + S(el(20, 46, 11.500, 10.500), a) + S(el(44, 48, 11.500, 10.500), a) + L('M15 37.500Q20 40 25 37.500M39 39.500Q44 42 49 39.500M13 47Q13 51 16 53M37 49Q37 53 40 55') + leaf(42, 8, 170, 1.300, b),
  salama: (a, b) => S('M32 14C48 14 56 26 55 37C54 50 44 57 32 57S10 50 9 37C8 26 16 14 32 14Z', a) + `<path d="M32 14C24 24 24 46 32 57M32 14C40 24 40 46 32 57M31 14C13 24 13 46 30 57M33 14C51 24 51 46 34 57" fill="none" stroke="${T[b]}" stroke-width="2.600"/>` + L('M32 14C24 24 24 46 32 57M32 14C40 24 40 46 32 57M31 14C13 24 13 46 30 57M33 14C51 24 51 46 34 57') + L('M28 14Q32 17 36 14M32 14C31 9 34 6 38 6C41 7 39 10 36 9'),
  coppia: (a, b) => S('M32 27C24 22 14 20 7 9C6 7 8 5 10 7C18 14 28 16 32 23C36 16 46 14 54 7C56 5 58 7 57 9C50 20 40 22 32 27Z', a) + S('M32 37C24 42 14 44 7 55C6 57 8 59 10 57C18 50 28 48 32 41C36 48 46 50 54 57C56 59 58 57 57 55C50 44 40 42 32 37Z', a) + S('M22 32C22 25 27 22 32 22S42 25 42 32S37 42 32 42S22 39 22 32Z', b) + L('M26 28Q32 33 38 28M26 36Q32 31 38 36M15 14l3-2M20 18l3-2M49 14l-3-2M44 18l-3-2M15 50l3 2M20 46l3 2M49 50l-3 2M44 46l-3 2'),
  patate: (a, b) => S('M28 17C38 9 56 13 57 26C58 37 46 41 38 38C28 36 20 25 28 17Z', a) + S('M8 39C8 28 20 24 30 29C41 33 47 43 41 50C34 58 9 55 8 39Z', b) + dots([38, 20], [48, 24], [44, 32], [17, 37], [27, 36], [24, 46], [35, 45]) + L('M13 44q3 4 7 5M50 17q3 2 3 6'),
  cozze: (a, b) => [[20, 24, -30], [45, 25, 25], [32, 44, -4]].map(([x, y, r]) => at(x, y, r, S('M0-15C9-12 13 0 9 9C6 15-6 15-9 9C-13 0-9-12 0-15Z', a) + S('M0-9C5-7 8 1 5 7C3 10-3 10-5 7C-8 1-5-7 0-9Z', b, 0) + L('M-7 10Q0 16 7 10'))).join(''),
  ferratella: (a, b) => S('M32 30C24 26 18 18 20 11C23 5 41 5 44 11C46 18 40 26 32 30Z', a) + S('M34 32C38 24 46 18 53 20C59 23 59 41 53 44C46 46 38 40 34 32Z', b) + S('M32 34C40 38 46 46 44 53C41 59 23 59 20 53C18 46 24 38 32 34Z', a) + S('M30 32C26 40 18 46 11 44C5 41 5 23 11 20C18 18 26 24 30 32Z', b) + L('M25 9L38 23M39 9L26 23M32 6V28M55 25L41 38M55 39L41 26M58 32H36M39 55L26 41M25 55L38 41M32 58V36M9 39L23 26M9 25L23 38M6 32H28'),
  arancia: (a, b) => S(el(26, 28, 20, 19.500), a) + dots([18, 24], [24, 20], [21, 33], [31, 37], [14, 30], [28, 28]) + leaf(26, 9, 8, 1.200, b) + W(el(44, 43, 15.500)) + `<path d="${el(44, 43, 12.500)}" fill="url(#${a})" filter="url(#q)"/>` + L('M44 30.500V55.500M31.500 43H56.500M35.200 34.200L52.800 51.800M52.800 34.200L35.200 51.800') + W(el(44, 43, 1.600)),
  ficodindia: (a, b) => S('M30 60C14 58 8 44 13 32C17 22 30 20 37 28C46 38 44 58 30 60Z', b) + [[17, 21, -22], [32, 16, 4], [46, 25, 32]].map(([x, y, r]) => at(x, y, r, S('M-5 8C-9 1-8-8-4-10H4C8-8 9 1 5 8Q0 11-5 8Z', a, 1.200) + L('M-4-10Q0-7 4-10') + dots([-3, -3], [3, -2], [0, 3]))).join('') + L('M21 36l2 2m0-2l-2 2M31 34l2 2m0-2l-2 2M26 45l2 2m0-2l-2 2M35 44l2 2m0-2l-2 2M19 48l2 2m0-2l-2 2'),
  sale: (a, b) => S('M4 50C10 47 16 53 22 50S34 47 40 50S54 53 60 50V57H4Z', b, 0) + S('M7 50C13 42 17 28 23 22C27 27 32 41 37 50Q22 53 7 50Z', a) + S('M29 50C36 39 40 21 45 13C50 22 54 40 58 50Q44 53 29 50Z', a) + dots([22, 32], [18, 41], [27, 43], [45, 24], [41, 35], [49, 37], [44, 45], [52, 46]) + L('M12 12l3 3m0-3l-3 3M26 9l2 2m0-2l-2 2M9 28l2 2m0-2l-2 2'),
  nocciole: (a, b) => ([[21, 26, -14], [43, 25, 16], [32, 45, 4]] as [number, number, number][]).map(([x, y, r]) => at(x, y, r, S('M0-13C8-11 13-4 12 3C11 10 5 13 0 14C-5 13-11 10-12 3C-13-4-8-11 0-13Z', a) + S('M-12 3C-7 7 7 7 12 3C11 10 5 13 0 14C-5 13-11 10-12 3Z', b, 0) + L('M-3-9C-6-6-7-3-7 0M4-9C6-6 7-3 7 0'))).join(''),
  pistacchi: (a, b) => ([[20, 22, -30], [43, 24, 25], [30, 45, -8]] as [number, number, number][]).map(([x, y, r]) => at(x, y, r, S('M0-14C9-11 12-2 10 5C8 12 3 14 0 14C-3 14-8 12-10 5C-12-2-9-11 0-14Z', b) + S('M0-13C5-8 6 2 0 11C-6 2-5-8 0-13Z', a, 0) + L('M0-8V5'))).join(''),
  capperi: (a, b) => ([[18, 24], [34, 18], [47, 30], [26, 38], [41, 46], [17, 50]] as [number, number][]).map(([x, y], i) => at(x, y, i * 31 - 40, S('M0-8C6-6 8 0 6 5C4 9-4 9-6 5C-8 0-6-6 0-8Z', a, 1) + L('M0-8C-3-3-3 3 0 8M0-8C3-3 3 3 0 8M0 8V13'))).join('') + leaf(50, 14, 10, 0.9, b),
  tavoletta: (a, b) => at(32, 32, -14, S('M-22-15H22V15H-22Z', a) + L('M-22 0H22M-7.300-15V15M7.300-15V15') + dots([-16, -9], [-12, -5], [1, -8], [13, -6], [17, -10], [-14, 7], [-2, 9], [3, 5], [15, 8])) + S('M44 46L55 42L58 51L48 56Z', b),
  provolone: (a, b) => S('M32 13C44 13 50 24 50 38C50 51 42 59 32 59S14 51 14 38C14 24 20 13 32 13Z', a) + `<path d="M17 25Q32 31 47 25M14 40Q32 47 50 40" fill="none" stroke="${T[b]}" stroke-width="2.400"/>` + L('M32 13C31 9 34 6 32 3M17 25Q32 31 47 25M14 40Q32 47 50 40M26 13Q32 17 38 13'),
  taleggio: (a, b) => S('M8 30L34 20L57 28V41L31 53L8 43Z', a) + S('M31 40L57 28V41L31 53Z', b, 0) + L('M8 30L31 40L57 28M31 40V53M17 31l5-2M30 27l5-2M37 32l5-2'),
  caponata: (a, b) => bowl(b, [[17, 28], [28, 25], [40, 27], [47, 30], [34, 31], [23, 32]].map(([x, y], i) => S(`M${x - 4} ${y - 3}L${x + 3} ${y - 4}L${x + 4} ${y + 2}L${x - 3} ${y + 3}Z`, i % 2 ? a : 'cotto', 0)).join('') + S(el(33, 24, 3, 2.4), 'salvia', 0) + leaf(40, 23, -30, 0.8)),
  cuscus: (a, b) => bowl('cotto', S('M12 31C15 19 25 14 32 14S49 19 52 31C44 36 20 36 12 31Z', a, 0) + dots([20, 27], [25, 22], [31, 18], [38, 21], [44, 27], [33, 25], [28, 30], [39, 30]) + at(35, 24, -20, S('M-10 0C-6-5 3-5 7-1L12-4V4L7 1C3 5-6 5-10 0Z', b, 0))),
  bottiglia: (a, b) => S('M26 6H38V18C38 23 45 25 45 34V54C45 57 43 58 41 58H23C21 58 19 57 19 54V34C19 25 26 23 26 18Z', a) + W('M19 36H45V50H19Z') + S('M25 4H39V11H25Z', b, 0) + L('M24 41H40M27 45H37'),
};

type Row = [string, Tint, Tint];
/** danie → motyw i dwa kolory */
const DISHES: Record<string, Row> = {};
const put = (motif: string, a: Tint, b: Tint, ids: string) => ids.split(' ').forEach((id) => { DISHES[id] = [motif, a, b]; });
put('spaghetti', 'burro', 'cotto', 'amatriciana tagliatelle-al-ragu spaghetti-alla-chitarra maccheroncini-di-campofilone');
put('spaghetti', 'burro', 'rosa', 'carbonara');
put('spaghetti', 'burro', 'panna', 'cacio-e-pepe');
put('spaghetti', 'sabbia', 'cotto', 'pici fileja');
put('spaghetti', 'sabbia', 'cacao', 'strangozzi-al-tartufo bigoli-in-salsa');
put('spaghetti', 'ocra', 'sabbia', 'tajarin lagane-e-ceci');
put('spaghetti', 'burro', 'cielo', 'pasta-con-le-sarde');
put('fascio', 'burro', 'cielo', 'pasta-di-gragnano');
put('vongole', 'burro', 'cielo', 'spaghetti-alle-vongole');
put('spaghetti', 'salvia', 'panna', 'pesto-genovese');
put('zuppa', 'cotto', 'panna', 'pappa-al-pomodoro');
put('zuppa', 'salvia', 'sabbia', 'ribollita fave-e-cicorie');
put('zuppa', 'ocra', 'panna', 'seupa-valpellinentze zuppa-gallurese');
put('zuppa', 'sabbia', 'cotto', 'jota bollito-misto-piemontese');
put('pescezuppa', 'cotto', 'cielo', 'cacciucco brodetto brodetto-alla-termolese');
put('pescezuppa', 'burro', 'cielo', 'fregola-con-arselle');
put('legumi', 'panna', 'cacao', 'lenticchie-castelluccio');
put('legumi', 'sabbia', 'panna', 'fagioli-di-sarconi fagiolina-del-trasimeno');
put('legumi', 'panna', 'ocra', 'crapiata');
put('risotto', 'burro', 'ocra', 'risotto-alla-milanese');
put('risotto', 'panna', 'salvia', 'risi-e-bisi');
put('risotto', 'burro', 'cielo', 'riso-patate-e-cozze');
put('polenta', 'burro', 'panna', 'polenta-concia fonduta-valdostana');
put('polenta', 'burro', 'cacao', 'carbonade-valdostana');
put('polenta', 'panna', 'cielo', 'baccala-alla-vicentina');
put('ravioli', 'burro', 'rosa', 'agnolotti-del-plin casoncelli');
put('ravioli', 'burro', 'ocra', 'tortelli-di-zucca cappellacci-di-zucca');
put('ravioli', 'panna', 'salvia', 'pansoti cjarsons culurgiones');
put('tortellini', 'burro', 'salvia', 'tortellini');
put('orecchiette', 'burro', 'salvia', 'orecchiette-cime-di-rapa');
put('orecchiette', 'sabbia', 'salvia', 'cavatelli strascinati');
put('orecchiette', 'ocra', 'salvia', 'malloreddus');
put('penne', 'burro', 'cotto', 'ragu-napoletano');
put('penne', 'burro', 'panna', 'pasta-alla-norcina');
put('penne', 'burro', 'malva', 'pasta-alla-norma');
put('gnocchi', 'sabbia', 'salvia', 'canederli');
put('gnocchi', 'salvia', 'panna', 'strangolapreti spatzle');
put('gnocchi', 'cotto', 'salvia', 'pallotte-cacio-e-ova');
put('lasagne', 'panna', 'cotto', 'lasagne-alla-bolognese vincisgrassi timballo-teramano');
put('lasagne', 'malva', 'cotto', 'parmigiana-di-melanzane');
put('lasagne', 'sabbia', 'salvia', 'pizzoccheri');
put('crespelle', 'burro', 'salvia', 'scrippelle-mbusse');
put('pizza', 'ocra', 'cotto', 'pizza-napoletana');
put('pizza', 'burro', 'ocra', 'farinata');
put('focaccia', 'burro', 'salvia', 'focaccia-genovese');
put('focaccia', 'cotto', 'salvia', 'focaccia-barese sardenaira');
put('piadina', 'panna', 'sabbia', 'piadina-romagnola torta-al-testo');
put('piadina', 'burro', 'panna', 'focaccia-di-recco');
put('carasau', 'sabbia', 'panna', 'pane-carasau');
put('taralli', 'ocra', 'sabbia', 'taralli');
put('carasau', 'cacao', 'sabbia', 'schuttelbrot');
put('pane', 'ocra', 'panna', 'pane-di-altamura');
put('pane', 'cacao', 'panna', 'pane-di-matera');
put('grissini', 'ocra', 'cielo', 'grissini-torinesi');
put('panino', 'ocra', 'cotto', 'lampredotto');
put('panino', 'sabbia', 'cotto', 'morzello');
put('panino', 'burro', 'cacao', 'pani-ca-meusa');
put('forma', 'ocra', 'burro', 'parmigiano-reggiano fontina montasio');
put('forma', 'burro', 'panna', 'asiago castelmagno fromadzo casciotta-urbino');
put('forma', 'cacao', 'panna', 'pecorino-romano fiore-sardo canestrato-di-moliterno');
put('forma', 'cotto', 'panna', 'puzzone-di-moena pecorino-toscano');
put('forma', 'sabbia', 'burro', 'formaggio-di-fossa');
put('spicchio', 'panna', 'cielo', 'gorgonzola');
put('caciocavallo', 'burro', 'ocra', 'caciocavallo-agnone caciocavallo-silano');
put('caciocavallo', 'ocra', 'burro', 'caciocavallo-podolico');
put('mozzarella', 'panna', 'salvia', 'mozzarella-di-bufala');
put('burrata', 'panna', 'salvia', 'burrata');
put('prosciutto', 'sabbia', 'rosa', 'prosciutto-di-parma prosciutto-san-daniele jambon-de-bosses');
put('prosciutto', 'cacao', 'cotto', 'speck-alto-adige prosciutto-di-norcia prosciutto-di-sauris');
put('mortadella', 'rosa', 'cotto', 'culatello-di-zibello');
put('affettato', 'cotto', 'salvia', 'bresaola-valtellina carne-salada mocetta');
put('mortadella', 'rosa', 'rosa', 'mortadella-bologna');
put('lardo', 'panna', 'rosa', 'lardo-di-arnad lardo-di-colonnata');
put('salame', 'cotto', 'rosa', 'soppressata-di-calabria ventricina-vastese ventricina-di-montenero mortadella-di-campotosto');
put('salame', 'rosa', 'cotto', 'ciauscolo lucanica signora-di-conca-casale');
put('salame', 'cacao', 'cotto', 'pitina nduja');
put('salame', 'cacao', 'ocra', 'lonzino-di-fico');
put('bistecca', 'cotto', 'salvia', 'bistecca-fiorentina');
put('bistecca', 'rosa', 'salvia', 'abbacchio');
put('cotoletta', 'ocra', 'burro', 'cotoletta-alla-milanese');
put('cotoletta', 'burro', 'salvia', 'frico');
put('involtini', 'rosa', 'salvia', 'saltimbocca bombette');
put('stufato', 'cielo', 'cacao', 'brasato-al-barolo ossobuco');
put('stufato', 'cotto', 'salvia', 'cassoeula pezzata');
put('stufato', 'salvia', 'cotto', 'palomba-alla-ghiotta pampanella');
put('stufato', 'cotto', 'burro', 'bagna-cauda');
put('affettato', 'sabbia', 'salvia', 'vitello-tonnato fegato-alla-veneziana');
put('salame', 'malva', 'rosa', 'brovada-e-muset');
put('spiedini', 'cotto', 'rosa', 'arrosticini');
put('spiedini', 'cacao', 'sabbia', 'torcinelli');
put('porchetta', 'ocra', 'rosa', 'porchetta-umbra porchetta-di-ariccia porceddu');
put('porchetta', 'rosa', 'salvia', 'cima-alla-genovese');
put('pesce', 'cielo', 'sabbia', 'stoccafisso-anconetana');
put('sarde', 'cielo', 'malva', 'sarde-in-saor');
put('sarde', 'cielo', 'salvia', 'sarde-a-beccafico');
put('granchio', 'cotto', 'rosa', 'moeche');
put('cassata', 'cielo', 'cotto', 'cappon-magro');
put('bottarga', 'ocra', 'cotto', 'bottarga-di-cabras');
put('cuscus', 'burro', 'cielo', 'cuscus-trapanese');
put('arancino', 'ocra', 'cotto', 'arancine');
put('arancino', 'cotto', 'panna', 'suppli');
put('olive', 'ocra', 'salvia', 'olive-ascolane');
put('panzerotto', 'ocra', 'cotto', 'panzerotti pizza-fritta');
put('torta', 'burro', 'salvia', 'torta-pasqualina');
put('panettone', 'ocra', 'sabbia', 'panettone');
put('pandoro', 'burro', 'panna', 'pandoro');
put('panettone', 'cacao', 'sabbia', 'parrozzo');
put('ciambella', 'ocra', 'cotto', 'torcolo-di-san-costanzo');
put('ciambella', 'cacao', 'salvia', 'zelten pandolce-genovese');
put('torta', 'cacao', 'panna', 'panforte frustingo');
put('sfogliatella', 'ocra', 'panna', 'sfogliatella');
put('crostata', 'ocra', 'burro', 'pastiera');
put('crostata', 'burro', 'ocra', 'pasticciotto fiadone');
put('strudel', 'ocra', 'burro', 'strudel-di-mele');
put('spirale', 'ocra', 'cacao', 'gubana presnitz rocciata pitta-mpigliata');
put('seadas', 'ocra', 'burro', 'seadas');
put('pardula', 'ocra', 'burro', 'pardulas');
put('crespelle', 'burro', 'malva', 'kaiserschmarrn');
put('cannolo', 'ocra', 'cotto', 'cannolo');
put('cassata', 'salvia', 'cotto', 'cassata');
put('tiramisu', 'cacao', 'ocra', 'tiramisu');
put('baba', 'ocra', 'burro', 'baba');
put('coppa', 'panna', 'burro', 'granita-siciliana');
put('coppa', 'cacao', 'panna', 'tartufo-di-pizzo');
put('maritozzo', 'ocra', 'panna', 'maritozzo');
put('biscotti', 'ocra', 'cacao', 'cantucci');
put('biscotti', 'burro', 'ocra', 'tegole-valdostane');
put('gianduiotto', 'cacao', 'burro', 'gianduiotto');
put('confetti', 'rosa', 'cielo', 'confetti-di-sulmona');
put('limone', 'burro', 'salvia', 'limone-di-sorrento');
put('limone', 'salvia', 'salvia', 'bergamotto');
put('tartufo', 'sabbia', 'cacao', 'tartufo-bianco-alba tartufo-bianco-molise');
put('sanmarzano', 'cotto', 'salvia', 'pomodoro-san-marzano');
put('pomodoro', 'cotto', 'salvia', 'melanzana-rossa-di-rotonda');
put('peperoncino', 'cotto', 'salvia', 'peperoni-cruschi');
put('cipolla', 'malva', 'salvia', 'cipolla-tropea');
put('radicchio', 'malva', 'panna', 'radicchio-di-treviso');
put('carciofo', 'salvia', 'salvia', 'carciofi-alla-giudia');
put('zafferano', 'malva', 'cotto', 'zafferano-dell-aquila');
put('liquirizia', 'cacao', 'burro', 'liquirizia-di-calabria');
put('caponata', 'malva', 'cotto', 'caponata');
put('bottiglia', 'cacao', 'cotto', 'aceto-balsamico-tradizionale');
put('bottiglia', 'ocra', 'cielo', 'colatura-di-alici');
put('mela', 'burro', 'salvia', 'mela-val-di-non');
put('nocciole', 'ocra', 'cacao', 'nocciola-del-piemonte');
put('pistacchi', 'salvia', 'sabbia', 'pistacchio-di-bronte');
put('capperi', 'salvia', 'salvia', 'cappero-delle-isole-eolie');
put('tavoletta', 'cacao', 'cotto', 'cioccolato-di-modica');
put('taleggio', 'rosa', 'panna', 'taleggio');
put('taleggio', 'ocra', 'burro', 'ragusano');
put('olive', 'salvia', 'salvia', 'nocellara-del-belice');
put('olive', 'malva', 'salvia', 'oliva-taggiasca');
put('forma', 'ocra', 'panna', 'grana-padano pecorino-sardo');
put('forma', 'sabbia', 'panna', 'canestrato-pugliese');
put('mozzarella', 'panna', 'cielo', 'ricotta-romana');
put('provolone', 'burro', 'ocra', 'provolone-del-monaco');
put('salame', 'cotto', 'salvia', 'finocchiona');
put('salame', 'rosa', 'panna', 'coppa-piacentina sopressa-vicentina');
put('penne', 'burro', 'rosa', 'pasta-alla-gricia');
put('pomodorini', 'cotto', 'salvia', 'pomodorino-del-piennolo pomodoro-di-pachino');
put('cime', 'salvia', 'burro', 'friarielli');
put('ciambella', 'ocra', 'panna', 'casatiello');
put('struffoli', 'ocra', 'cotto', 'struffoli');
put('limone', 'burro', 'salvia', 'limone-costa-d-amalfi');
put('mela', 'cotto', 'salvia', 'melannurca-campana');
put('carciofo', 'salvia', 'malva', 'carciofo-di-paestum carciofo-romanesco');
put('fico', 'burro', 'ocra', 'fico-bianco-del-cilento');
put('nocciole', 'ocra', 'cacao', 'nocciola-di-giffoni');
put('stufato', 'cotto', 'salvia', 'coda-alla-vaccinara');
put('zuppa', 'cotto', 'panna', 'trippa-alla-romana');
put('cime', 'salvia', 'panna', 'puntarelle');
put('pane', 'cacao', 'panna', 'pane-di-genzano');
put('lardo', 'panna', 'cotto', 'guanciale');
put('bottiglia', 'salvia', 'burro', 'olio-sabina olio-cartoceto');
put('michetta', 'ocra', 'panna', 'michetta');
put('forma', 'ocra', 'burro', 'bitto');
put('tavoletta', 'panna', 'ocra', 'torrone-di-cremona');
put('coppa', 'cotto', 'burro', 'mostarda-di-cremona');
put('torta', 'cacao', 'ocra', 'bonet');
put('peperone', 'cotto', 'salvia', 'peperone-di-carmagnola');
put('biscotti', 'ocra', 'cacao', 'baci-di-dama');
put('mozzarella', 'panna', 'salvia', 'robiola-di-roccaverano vastedda-del-belice');
put('cardo', 'panna', 'salvia', 'cardo-gobbo');
put('forma', 'sabbia', 'panna', 'toma-piemontese');
put('carciofo', 'malva', 'salvia', 'carciofo-di-sant-erasmo');
put('asparagi', 'panna', 'salvia', 'asparago-di-bassano');
put('radicchio', 'panna', 'cotto', 'radicchio-di-castelfranco');
put('spiga', 'burro', 'ocra', 'riso-vialone-nano');
put('spicchio', 'burro', 'ocra', 'monte-veronese');
put('taleggio', 'ocra', 'burro', 'stelvio');
put('pesce', 'cielo', 'rosa', 'salmerino-del-trentino');
put('bottiglia', 'burro', 'salvia', 'olio-garda-trentino');
put('bottiglia', 'salvia', 'ocra', 'olio-tergeste olio-terra-di-bari');
put('spirale', 'ocra', 'malva', 'putizza');
put('radicchio', 'cotto', 'rosa', 'rosa-di-gorizia');
put('aglio', 'rosa', 'salvia', 'aglio-di-resia');
put('basilico', 'salvia', 'salvia', 'basilico-genovese');
put('penne', 'burro', 'salvia', 'trofie');
put('biscotti', 'burro', 'panna', 'canestrelli');
put('bottiglia', 'burro', 'ocra', 'olio-riviera-ligure');
put('sarde', 'cielo', 'rosa', 'acciughe-sotto-sale');
put('burrata', 'panna', 'salvia', 'squacquerone');
put('zampone', 'rosa', 'cotto', 'zampone-modena');
put('salame', 'rosa', 'cotto', 'cotechino-modena');
put('gnoccofritto', 'ocra', 'panna', 'gnocco-fritto');
put('focaccia', 'ocra', 'salvia', 'erbazzone');
put('ciliegie', 'cotto', 'salvia', 'ciliegia-di-vignola');
put('salama', 'cotto', 'sabbia', 'salama-da-sugo');
put('coppia', 'ocra', 'panna', 'coppia-ferrarese');
put('biscotti', 'panna', 'sabbia', 'ricciarelli');
put('prosciutto', 'cotto', 'panna', 'cinta-senese');
put('zafferano', 'malva', 'cotto', 'zafferano-di-san-gimignano');
put('spiga', 'ocra', 'sabbia', 'farro-della-garfagnana');
put('focaccia', 'cacao', 'salvia', 'castagnaccio');
put('bottiglia', 'salvia', 'salvia', 'olio-chianti-classico');
put('tartufo', 'cacao', 'malva', 'tartufo-nero-di-norcia');
put('patate', 'rosa', 'sabbia', 'patata-di-colfiorito');
put('spiga', 'ocra', 'cacao', 'farro-di-monteleone');
put('torta', 'cacao', 'malva', 'pampepato-di-terni');
put('cozze', 'malva', 'rosa', 'mosciolo-di-portonovo');
put('legumi', 'sabbia', 'ocra', 'cicerchia-di-serra-de-conti');
put('piadina', 'ocra', 'burro', 'crescia');
put('mela', 'rosa', 'salvia', 'mela-rosa-dei-sibillini');
put('aglio', 'malva', 'salvia', 'aglio-rosso-di-sulmona');
put('legumi', 'cacao', 'sabbia', 'lenticchia-di-santo-stefano');
put('forma', 'cacao', 'panna', 'pecorino-di-farindola');
put('crostata', 'ocra', 'cacao', 'bocconotto');
put('ferratella', 'ocra', 'burro', 'ferratelle');
put('caciocavallo', 'panna', 'ocra', 'scamorza-molisana');
put('bottiglia', 'burro', 'cotto', 'olio-molise');
put('salame', 'cotto', 'panna', 'capocollo-di-martina-franca');
put('taralli', 'ocra', 'sabbia', 'frisella');
put('cipolla', 'rosa', 'salvia', 'lampascioni');
put('legumi', 'salvia', 'sabbia', 'lenticchia-di-altamura');
put('forma', 'cacao', 'burro', 'pecorino-di-filiano');
put('olive', 'malva', 'salvia', 'olive-di-ferrandina');
put('patate', 'sabbia', 'ocra', 'patata-della-sila');
put('forma', 'ocra', 'panna', 'pecorino-crotonese');
put('salame', 'cotto', 'rosa', 'capocollo-di-calabria');
put('arancia', 'ocra', 'salvia', 'clementine-di-calabria');
put('limone', 'salvia', 'salvia', 'cedro-di-santa-maria');
put('pesce', 'panna', 'cotto', 'stocco-di-mammola');
put('arancia', 'cotto', 'salvia', 'arancia-rossa-di-sicilia');
put('ficodindia', 'ocra', 'salvia', 'ficodindia-dell-etna');
put('panino', 'ocra', 'burro', 'panelle');
put('focaccia', 'cotto', 'burro', 'sfincione');
put('fico', 'rosa', 'salvia', 'frutta-martorana');
put('sale', 'panna', 'cielo', 'sale-marino-di-trapani');
put('aglio', 'cotto', 'salvia', 'aglio-rosso-di-nubia');
put('pane', 'cacao', 'burro', 'pane-nero-di-castelvetrano');
put('carciofo', 'salvia', 'ocra', 'carciofo-spinoso-di-sardegna');
put('zafferano', 'malva', 'ocra', 'zafferano-di-sardegna');
put('bistecca', 'rosa', 'salvia', 'agnello-di-sardegna');
put('caciocavallo', 'burro', 'ocra', 'casizolu');
put('salame', 'malva', 'cotto', 'boudin');
put('coppa', 'panna', 'burro', 'brossa');

/** ikony z src/icons (filtry kategorii, dania bez rysunku) */
const ICON_ROWS: Record<string, Row> = {
  antipasto: ['olive', 'ocra', 'salvia'], primo: ['spaghetti', 'burro', 'cotto'], secondo: ['bistecca', 'cotto', 'salvia'], pizza: ['pizza', 'ocra', 'cotto'],
  street: ['arancino', 'ocra', 'cotto'], dolce: ['cannolo', 'ocra', 'cotto'], formaggio: ['forma', 'ocra', 'burro'], salume: ['prosciutto', 'sabbia', 'rosa'],
  pane: ['pane', 'ocra', 'panna'], prodotto: ['limone', 'burro', 'salvia'], 'pasta-ripiena': ['ravioli', 'burro', 'rosa'], granita: ['coppa', 'panna', 'burro'],
  cantucci: ['biscotti', 'ocra', 'cacao'], pesto: ['spaghetti', 'salvia', 'panna'],
};
/** Cały rysunek: miękki cień pod spodem, potem farba. */
const row = (r: Row) => {
  const art = `<g stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round">${M[r[0]](r[1], r[2])}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256"><defs>${DEFS}</defs><ellipse cx="33" cy="55" rx="24" ry="4.500" fill="${INK}" opacity=".32" filter="url(#s)"/><g filter="url(#b)">${art}</g></svg>`;
};
/** plac w perspektywie, jak u Perugina i Piera della Francesca: jasne płyty zbiegające się na horyzoncie */
const paving = (y: number) => `<path d="M-14 ${y}H114V80H-14Z" fill="#dcc79c"/><path d="${Array.from({ length: 13 }, (_, i) => `M${50 + (i - 6) * 9} ${y}L${50 + (i - 6) * 30} 80`).join('')}M-14 ${y + 3}H114M-14 ${y + 7.5}H114M-14 ${y + 14}H114" stroke="#96663f" stroke-width=".7" opacity=".6"/><path d="M-14 ${y}H114" stroke="#fbf0cf" stroke-width=".6"/>`;
/** Pejzaż w tle miniatur i dań (pole −14…114 × 80), jak za postaciami Quattrocenta: góry we mgle, wzgórza, rzeka, cyprysy. `h`: odmiana, `y`: linia wzgórz */
export const LANDSCAPE_DEFS = `${lit('lh', '#6f9468')}${lit('lg', '#6f8040')}${lit('lc', '#33492f')}<linearGradient id="lm" x2="0" y2="1"><stop stop-color="#4f7da0"/><stop offset="1" stop-color="#b4cdc6"/></linearGradient>
  <filter id="lf" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="1.6"/></filter>
  <filter id="ln" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".12 .2" numOctaves="4" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation=".25" result="d"/><feColorMatrix in="n" values=".9 0 0 0 .56 .9 0 0 0 .56 .8 0 0 0 .62 0 0 0 0 1"/><feComposite in="d" operator="arithmetic" k1="1"/></filter>
  <filter id="lk" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".022 .075" numOctaves="5" seed="23" result="n"/><feColorMatrix values="0 0 0 0 .42 0 0 0 0 .47 0 0 0 0 .56 4 0 0 0 -2.2" result="a"/><feOffset in="n" dy="-1.1"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .94 0 0 0 0 .8 5 0 0 0 -2.6" result="b"/><feMerge><feMergeNode in="a"/><feMergeNode in="b"/></feMerge><feComponentTransfer><feFuncA type="linear" slope=".8"/></feComponentTransfer></filter>`;
/** Drzewo krajobrazu od podstawy (x, b): gatunek zależy od regionu. */
const treeArt = (kind: TreeKind, x: number, b: number, k: number): string => {
  const P = (d: string, fill = 'url(#lc)') => `<path transform="translate(${x} ${b}) scale(${k})" d="${d}" fill="${fill}"/>`, trunk = P('M-.5 0l.2-9h.7l.3 9z', '#5a3a26'), glow = (d: string) => `<path transform="translate(${x} ${b}) scale(${k})" d="${d}" stroke="#d8c77a" stroke-width=".45" fill="none" opacity=".75"/>`;
  if (kind === 'fir') return trunk + P('M0-19l2.600 5h-1.200l2.600 4.500h-1.500l3 5.500H-5.500l3-5.500H-4L-1.400-14h-1.200z') + glow('M-.6-16.500l-1.600 3M-1.400-12l-1.900 3.200M-2-7.500l-1.900 3');
  if (kind === 'pine') return P('M-.5 0q.2-7-.2-12h1.400q-.4 5 0 12z', '#5a3a26') + P('M-8-12c-1-3 3-4.500 5-4 2-2.500 6-2 7 0 3-.5 5 2 4 4-4 1.400-12 1.400-16 0z') + glow('M-6-13.600q2-1.600 4-1.200M0-15.200q2-1 4 .2');
  if (kind === 'palm') return P('M-.6 0q1.200-7 0-14h1.200q1.200 7 .4 14z', '#6e5236') + P('M0-14c-3-3-7-1.500-8 2 2.500-1.500 5-1.500 7-.8-3 .5-5 3-5 6 1.600-2.400 3.600-3.800 5.600-4.400 0 2.400-.4 4-1 5.600 2-1.400 2.800-3.600 2.600-5.800 2 1.200 3.200 3 3.800 5 .7-2.600-.4-4.600-2.400-6 2.400 0 4.800.6 6.400 2.200-1.400-4-5.600-6.600-9-3.800z');
  if (kind === 'olive') return P('M-1.200 0q1.600-3-.2-6l1.200-.4q.6 1.200 1 2.200.6-1.600 1.800-2.600l.8.800q-1.800 2.600-1 6z', '#6b5843') + P('M-6-6c-1.600-3 1-5 3-4.600.6-2.400 4-3 5.400-1.200 2-1 4.600.4 4.400 2.600 1.600 1 1 3.600-.8 3.600-3 1-9 1.200-12-.4z', '#6f8058') + glow('M-4.600-8.600q1-1.400 2.600-1M0-10.600q1.600-1 3 .2');
  if (kind === 'poplar') return trunk + P('M0-20c2.400 3 3 8 2.400 13-.4 3-1.200 4-2.400 4s-2-1-2.400-4c-.6-5 0-10 2.400-13z', '#54703f') + glow('M-1.200-7q-.7-5 .7-9.500M.6-6q.6-4 0-8');
  return P('M0 0C-3-3-2-12 0-18 2-12 3-3 0 0z') + glow('M-.9-4q-.3-6 .8-11');
};
/** Góry i morze na horyzoncie według regionu; `s`: przesunięcie miasta. */
function horizon(y: number, s: number, { relief, sea }: CityStyle): string {
  const snow = (x: number, t: number, w: number, h: number) => `<path d="M${x - w} ${t + h}L${x} ${t}l${w} ${h}q-${w * 0.3} -${h * 0.25}-${w * 0.5} .4t-${w * 0.55}-.3-${w * 0.5} .2z" fill="#f6f4ea" opacity=".9" filter="url(#ln)"/>`;
  const far = relief === 'plain' ? '' : `<path d="M-14 ${y - 6}C${-4 + s} ${y - 9} ${1 + s} ${y - 18} ${8 + s} ${y - 17}S${16 + s} ${y - 9} ${24 + s} ${y - 12}S${34 + s} ${y - 23} ${42 + s} ${y - 21}S${54 + s} ${y - 10} ${64 + s} ${y - 11}S${78 + s} ${y - 20} ${86 + s} ${y - 18}S106 ${y - 9} 114 ${y - 10}V80H-14Z" fill="#9dbccb" opacity=".6" filter="url(#ln)"/>`;
  const high = relief === 'alps' || relief === 'peaks', t = relief === 'alps' ? 27 : 21;
  const tall = high ? `<path d="M-14 ${y - 8}L${2 + s} ${y - t + 6}l7 7 ${13} -${t * 0.55} 9 9 8-6 11 12 12-${t * 0.6} 8 7 7-5L114 ${y - 9}V80H-14z" fill="url(#lm)" opacity=".8" filter="url(#ln)"/>${snow(22 + s, y - t * 0.95 - (relief === 'alps' ? 1 : -2), 5.5, 6)}${relief === 'alps' ? snow(62 + s, y - 22, 5, 5) + snow(2 + s, y - t + 6, 4, 4) : ''}` : '';
  const cone = relief === 'volcano' ? `<path d="M${30 + s} ${y}Q${48 + s} ${y - 8} ${55 + s} ${y - 21}q3 1.600 6.500 0Q${70 + s} ${y - 8} ${92 + s} ${y}z" fill="url(#lm)" filter="url(#ln)"/><path d="M${58 + s} ${y - 21}q-2-4 1-6t0-6q3 2 1.500 6t1 6z" fill="#f4ead8" opacity=".55" filter="url(#lf)"/>` : '';
  const near = high ? '' : `<path d="M-14 ${y - 3}C-4 ${y - 5} ${4 + s} ${y - 8} ${12 + s} ${y - 12}S${22 + s} ${y - 6} ${32 + s} ${y - 7}S${52 + s} ${y - 14} ${60 + s} ${y - 12}S${72 + s} ${y - 5} ${82 + s} ${y - 6}S106 ${y - 12} 114 ${y - 10}V80H-14Z" fill="url(#lm)" opacity="${relief === 'plain' ? 0.35 : 0.8}" filter="url(#ln)"${relief === 'plain' ? ` transform="translate(0 ${(y * 0.45).toFixed(1)}) scale(1 .55)"` : ''}/>`;
  const water = sea ? `<path d="M-14 ${y - 6}H114V${y + 6}H-14z" fill="#3f7fa0"/><path d="M-14 ${y - 6}H114M${4 + s} ${y - 4}h9M${30 + s} ${y - 3.4}h12M${58 + s} ${y - 4.4}h8M${80 + s} ${y - 3.6}h11" stroke="#eef6e6" stroke-width=".35" opacity=".7"/>` : '';
  return far + tall + cone + near + water;
}
export function landscape(h: number, y: number, piazza = false): string {
  const { style, seed } = city(), [top, mid, low] = style.sky, hour = seed % 3; // pora dnia: ranek, południe, złota godzina
  const tone = (c: string) => (hour === 1 ? c : mix(c, hour ? '#f0a860' : '#cfe0ea', hour ? 0.16 : 0.2));
  const cy = (x: number, b: number, k: number) => treeArt(style.trees, x, b, k);
  const s = h % 9;
  return `<linearGradient id="ls" x2="0" y2="1"><stop stop-color="${tone(top)}"/><stop offset=".4" stop-color="${tone(mid)}"/><stop offset=".68" stop-color="${tone(low)}"/></linearGradient><path d="M-14 0H114V80H-14Z" fill="url(#ls)"/><g transform="translate(${-(h % 90) * 4} 0)"><path d="M${(h % 90) * 4 - 14} 0h128v${y}h-128z" filter="url(#lk)"/></g>
    ${horizon(y, s, style)}
    <path d="M${26 + s} ${y - 2}q3-3 6-3.4v-2.4l1-1.8 1 1.8v1.6h2.2l1.4-1 1.4 1v-3l.8-2 .8 2v3h2q.2-2.6 2-3 1.8.4 2 3h2l1.2-1 1.2 1v2q3 .4 5 2.2z" fill="#7d98a6" opacity=".6"/>
    <path d="M${60 + s} 12q1.2-1.2 2 0 .9-1.2 2 0M${66 + s} 15q.9-.9 1.5 0 .7-.9 1.5 0M${57 + s} 17q.8-.8 1.3 0 .6-.8 1.3 0" fill="none" stroke="#3d3a44" stroke-width=".3" opacity=".7"/>
    <path d="M-14 ${y + 2}Q8 ${y - 8} 30 ${y - 1}T66 ${y - 3}T114 ${y - 4}V80H-14Z" fill="url(#lh)"/><path d="M${62 + s} ${y - 2}Q${40 + s} ${y + 2} ${58 + s} ${y + 6}T${40 + s} ${y + 16}H${52 + s}Q${72 + s} ${y + 8} ${64 + s} ${y + 5}T${66 + s} ${y - 2}Z" fill="#dbe4cc" opacity=".8"/>
    <g fill="#42663f" opacity=".8">${Array.from({ length: 22 }, (_, i) => `<ellipse cx="${-10 + i * 5.7 + ((h >> (i % 7)) % 3)}" cy="${y + 1.5 + ((i * 7 + h) % 5)}" rx="1.3" ry="1"/>`).join('')}</g><g fill="#c9c779" opacity=".7">${Array.from({ length: 22 }, (_, i) => `<ellipse cx="${-10.5 + i * 5.7 + ((h >> (i % 7)) % 3)}" cy="${y + 1.1 + ((i * 7 + h) % 5)}" rx=".6" ry=".4"/>`).join('')}</g>
    ${cy(7 + s, y + 5, 0.8)}${cy(12 + s, y + 7, 1)}${cy(84 + s, y + 3, 0.75)}${cy(89 + s, y + 6, 1.05)}
    <path d="M-14 ${y + 15}Q28 ${y + 5} 58 ${y + 11}T114 ${y + 9}V80H-14Z" fill="url(#lg)"/><path d="M-14 ${y + 15}Q28 ${y + 5} 58 ${y + 11}T114 ${y + 9}" fill="none" stroke="#e6cf87" stroke-width=".5" opacity=".7"/>${piazza ? paving(y + 12) : ''}`;
}
/** Danie jak na planszach Jacopa Ligozziego i Giovanny Garzoni: piórko i akwarela na pergaminie, cień kreskowany. Dla list, kart i kafelków; mapa bierze samo danie. */
const panel = (r: Row, h: number) => {
  const art = `<g stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${M[r[0]](r[1], r[2])}</g>`;
  const shade = Array.from({ length: 17 }, (_, i) => { const x = 12 + i * 2.9, w = Math.sin(((i + 1) / 18) * Math.PI); return `M${(x + 2.5 * w).toFixed(1)} ${(54.5 - 2.6 * w).toFixed(1)}L${(x - 2.5 * w).toFixed(1)} ${(54.5 + 3.4 * w).toFixed(1)}`; }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256"><defs>${DEFS}<radialGradient id="pg" cx=".45" cy=".42" r=".8"><stop stop-color="#f8eed6"/><stop offset=".7" stop-color="#eedfbd"/><stop offset="1" stop-color="#d9c293"/></radialGradient>
    <filter id="pm" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="${h % 50}"/><feColorMatrix values=".35 0 0 0 .83 .4 0 0 0 .8 .55 0 0 0 .72 0 0 0 0 1" result="n"/><feComposite in="SourceGraphic" in2="n" operator="arithmetic" k1="1"/></filter></defs>
    <path d="M0 0H64V64H0Z" fill="url(#pg)" filter="url(#pm)"/><ellipse cx="36" cy="55" rx="24" ry="4" fill="#8a6a4a" opacity=".32" filter="url(#s)"/><path d="${shade}" stroke="${INK}" stroke-width=".45" stroke-linecap="round" opacity=".55"/>
    <g transform="translate(3.5 2.5) scale(.89)">${art}</g></svg>`;
};
const url = (r: Row) => `data:image/svg+xml,${encodeURIComponent(row(r))}`;

const urls = new Map<string, string>();
/** Rysunek dania jako adres data: (img, <image> i płótno mapy regionu). */
export function dolceDish(id: string): string | undefined {
  const r = DISHES[id];
  if (!r) return undefined;
  let u = urls.get(id);
  if (!u) urls.set(id, (u = url(r)));
  return u;
}
const panels = new Map<string, string>();
export function dolcePanel(id: string): string | undefined {
  const r = DISHES[id];
  if (!r) return undefined;
  let u = panels.get(id);
  if (!u) {
    let h = 5;
    for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    panels.set(id, (u = `data:image/svg+xml,${encodeURIComponent(panel(r, h))}`));
  }
  return u;
}
/** Wnętrze ikony `name` (pole 64 × 64) w tym samym stylu; undefined, gdy nie ma motywu. Obrazek, bo ma własne gradienty. */
export function dolceIcon(name: string): string | undefined {
  const r = ICON_ROWS[name] ?? (M[name] && (Object.values(DISHES).find((d) => d[0] === name)));
  return r && `<image href="${url(r)}" width="64" height="64"/>`;
}
