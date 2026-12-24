// Winieta miejsca jako miniatura malarska (motyw „Dolce Vita”): łukowe okno w złoconej ramie, niebo, wzgórza i budynek ze światłem
// z lewej, bez konturów i bez obwódki naklejki. Rysunek zostaje ten sam (klasy c-* i d-* z regions/flat), zmienia się tylko farba.
// Obrazek SVG jako adres data:, więc gradienty i filtry liczą się raz, a nie przy każdym ruchu mapy. Pole 100 × 80, jak winieta.
import { city, signedVig } from './city-style';
import { brush, INK, landscape, LANDSCAPE_DEFS, mix, pen } from './dolce-dishes';
import { face } from './dolce-figures';
import { DOLCE } from './theme';

/** farba → klasy z flat.css, które nią malujemy */
const PAINT: Record<string, string> = {
  '#ecd9b4': 'c-stone c-granite d-wall d-granite d-pasta c-sand c-cream c-sicily',
  '#cfae7c': 'c-stone2 c-granite2 d-skin d-stone d-granite2 d-roe2',
  '#a8845a': 'c-stone3 c-cliff c-ochre',
  '#b84a2c': 'c-roof d-roof c-brick c-redearth c-rock d-rock c-cork d-cork d-shirt',
  '#96301f': 'c-brick2 d-rock2 c-red c-chili c-nduja c-salame d-shirt2 c-tomato d-fire',
  '#d4862c': 'c-fire c-pork d-meat d-fire2 d-bread2 d-roe d-pumpkin c-copper c-orange c-pumpkin d-boat d-copper',
  '#7f9a4a': 'c-green d-leaf d-prato c-leaf c-vine c-rice d-cabbage d-reed2 d-ground2',
  '#4d6e3c': 'c-green2 d-leaf2 c-pine c-teal',
  '#3f5236': 'c-cypress',
  '#97a274': 'c-olive c-glassg',
  '#3f7fa6': 'c-water d-water d-water2 c-blue',
  '#a9c6cb': 'c-glass c-sky',
  '#2f5f94': 'd-cobalt d-mould',
  '#7a4e30': 'c-wood d-wood c-cliff2 c-root c-copper2 c-brown c-mud d-pumpkin2 d-copper2',
  '#50301f': 'c-choc d-dark',
  '#43291d': 'c-dark',
  '#e6b84a': 'c-flame c-straw c-bread c-cheese d-reed d-reed3 d-ground d-wall2 d-fire3 d-bread d-rind c-pasta c-berg c-lemon c-wheat c-honey c-yellow c-mustard',
  '#f5ead6': 'c-white c-sheep d-wool d-marble c-lime c-fat c-snow c-marble c-mozz c-cow',
  '#c3b8a4': 'c-fish d-stone2 d-fish d-tin c-concrete c-grey c-trullo d-smoke',
  '#8c8071': 'c-concrete2 c-buffalo c-rockg c-lava',
  '#dba08a': 'd-marble2 d-pink d-pink2 d-pig d-pig2 d-rosa d-lardo c-pig c-pink c-ham',
  '#743f56': 'd-plum c-onion c-grape c-purple',
  '#a86a80': 'c-onion2',
};
const paints = Object.entries(PAINT);
/** laserunki jak w temperze i oleju: ciepłe światło z lewej, pełna barwa, głęboki cień z prawej */
const lit = (id: string, c: string) => `<linearGradient id="${id}" x2=".9" y2=".8"><stop stop-color="${mix(c, '#fff0cf', 0.42)}"/><stop offset=".42" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, '#3a1f22', 0.36)}"/></linearGradient>`;

/** faktury materiałów, kładzione cienkim pędzlem na farbę: ciosy, dachówki, słoje (wzór); liście, woda, skała, łan, tynk (nieregularne dotknięcia pędzla) */
const T = (id: string, w: number, h: number, art: string, k: number) => `<pattern id="t${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}" patternTransform="scale(${k})"><g fill="none" stroke-linecap="round">${art}</g></pattern>`;
/** `k`: skala faktury (1: winieta 100 × 80; duża scena 320 × 200 potrzebuje większej) */
const textures = (k: number) => [
  T('a', 8, 4.8, `<path d="M0 0H3V2.4H0ZM4.6 2.4H8V4.8H4.6Z" fill="#7a4a24" opacity=".13"/><path d="M3 0H7V2.4H3Z" fill="#fff3d2" opacity=".16"/><path d="M0 .1H8M0 2.5H8M3 .1V2.5M7 .1V2.5M1.2 2.5V4.8M4.6 2.5V4.8" stroke="${INK}" stroke-width=".17" opacity=".42"/><path d="M.2 .35H2.8M3.2 .35H6.8M1.4 2.75H4.4M4.8 2.75H7.8" stroke="#fff6dc" stroke-width=".15" opacity=".6"/>`, k),
  T('r', 2, 1.7, `<path d="M0 .2Q1 1.9 2 .2" stroke="#4a160e" stroke-width=".28" opacity=".6"/><path d="M.55 .1Q.75 .8 1.15 .9" stroke="#ffd9a4" stroke-width=".2" opacity=".6"/>`, k),
  T('t', 9, 2, `<path d="M0 .4Q4 .1 9 .4M0 1.4Q3 1.8 9 1.4" stroke="#2c140b" stroke-width=".18" opacity=".5"/><path d="M1 .9H6" stroke="#f1c78c" stroke-width=".14" opacity=".5"/>`, k),
].join('') + ([
  ['l', [0.6, 0.75], '.86 .8 .4', '.08 .17 .1', 0.42], ['w', [0.05, 0.5], '.93 .97 .9', '.05 .2 .32', 0.55], ['s', [0.8, 0.2], '1 .93 .66', '.45 .26 .08', 0.42],
  ['k', [0.3, 0.42], '1 .93 .8', '.2 .13 .14', 0.42], ['p', [0.09, 0.16], '1 .96 .84', '.36 .2 .12', 0.28],
] as const).map(([id, [fx, fy], light, dark, a]) => {
  const dab = (ch: string, rgb: string, lift: number, out: string) => { const v = rgb.split(' ').map((x) => `0 0 0 0 ${x}`).join(' '); return `<feColorMatrix in="n" values="${v} ${ch} 0 ${lift}" result="${out}"/>`; };
  return `<filter id="f${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${fx / k} ${fy / k}" numOctaves="4" seed="11" result="n"/>${dab('0 3.4 0', dark, -1.55, 'a')}${dab('3.6 0 0', light, -1.8, 'b')}<feMerge result="m"><feMergeNode in="a"/><feMergeNode in="b"/></feMerge><feComposite in="m" in2="SourceAlpha" operator="in"/><feComponentTransfer><feFuncA type="linear" slope="${a}"/></feComponentTransfer></filter>`;
}).join('') + `<filter id="wb" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="1.6" xChannelSelector="R" yChannelSelector="G"/></filter>`;
const MATERIAL: Record<string, string> = {
  a: 'c-stone c-stone2 c-stone3 c-granite c-granite2 c-ochre c-brick c-brick2 d-wall d-granite d-granite2 d-stone c-concrete c-concrete2 c-trullo c-grey', p: 'c-lime c-white c-marble d-marble c-snow c-cream c-sand', r: 'c-roof d-roof',
  l: 'c-green c-green2 c-pine c-cypress c-olive c-vine c-leaf d-leaf d-leaf2 d-prato d-ground2', w: 'c-water d-water d-water2', t: 'c-wood d-wood', k: 'c-cliff c-cliff2 c-rock d-rock d-rock2 c-rockg c-lava c-redearth', s: 'c-wheat c-straw d-ground',
};
const MAT = new Map(Object.entries(MATERIAL).flatMap(([m, k]) => k.split(' ').map((c) => [c, m] as const)));
/** zasięg ścieżki [lewo, prawo, dół, góra] (punkty sterujące krzywych też się liczą, dokładność do tła wystarcza) */
function extent(d: string): number[] {
  let x = 0, y = 0, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const [, c, args] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    const n = (args.match(/-?(?:\d*\.\d+|\d+)/g) ?? []).map(Number), C = c.toUpperCase(), rel = c !== C, step = { H: 1, V: 1, M: 2, L: 2, T: 2, S: 4, Q: 4, C: 6 }[C];
    if (!step) continue; // łuki pomijane, Z nic nie zmienia
    for (let i = 0; i + step <= n.length; i += step) {
      if (C === 'H') x = n[i] + (rel ? x : 0); else if (C === 'V') y = n[i] + (rel ? y : 0);
      else { x = n[i + step - 2] + (rel ? x : 0); y = n[i + step - 1] + (rel ? y : 0); }
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
  }
  return [x0, x1, y1, y0];
}
/** Szeroki obraz (−14…114): ziemia, morze i pagórki, które dochodzą do brzegu pola 0…100, dochodzą do brzegu obrazu. */
function toEdges(d: string): string {
  const [a, b, low] = extent(d), l = Math.abs(a) < 0.6, r = Math.abs(b - 100) < 0.6;
  if ((!l && !r) || b - a < 12 || low < 40) return '';
  const from = l ? -14 : a, to = r ? 114 : b, k = (to - from) / (b - a);
  return ` transform="matrix(${k.toFixed(4)} 0 0 1 ${(from - a * k).toFixed(2)} 0)"`;
}
/** prostokątna ściana [x, góra, szerokość, wysokość] z zapisu ścieżki albo undefined */
function wallOf(d: string): number[] | undefined {
  const m = /^M(-?[\d.]+)[ ,]?(-?[\d.]+)(?:v-([\d.]+)|V(-?[\d.]+))h([\d.]+)v([\d.]+)(?:h-[\d.]+)?z$/i.exec(d.trim());
  if (!m) return undefined;
  const y = +m[2], h = m[3] ? +m[3] : y - +m[4];
  return h > 0 ? [+m[1], y - h, +m[5], h] : undefined;
}
/** Architektura ściany: cień na boku, gzyms z cieniem pod nim, gzyms międzypiętrowy, boniowanie na narożach, cokół. */
function architecture([x, y, w, h]: number[]): string {
  const f = (n: number) => +n.toFixed(2), q: string[] = [];
  if (w >= 9) for (let i = 0; i * 2.4 + 3 < h; i++) { const l = i % 2 ? 1.1 : 1.8, t = f(y + 1.6 + i * 2.4); q.push(`M${f(x)} ${t}h${l}v1.9h-${l}zM${f(x + w - l)} ${t}h${l}v1.9h-${l}z`); }
  return `<path d="M${f(x + w * 0.66)} ${f(y)}h${f(w * 0.34)}v${f(h)}h-${f(w * 0.34)}z" fill="#3a1f22" opacity=".17"/>${q.length ? `<path d="${q.join('')}" fill="#fff1d2" opacity=".38" stroke="${INK}" stroke-width=".12"/>` : ''}
    <path d="M${f(x)} ${f(y + 1)}h${f(w)}v1.1h-${f(w)}z" fill="#3a1f22" opacity=".3"/><path d="M${f(x - 0.6)} ${f(y - 0.1)}h${f(w + 1.2)}v.55h-${f(w + 1.2)}zM${f(x - 0.3)} ${f(y + 0.5)}h${f(w + 0.6)}v.5h-${f(w + 0.6)}z" fill="#f8e8c6" stroke="${INK}" stroke-width=".13"/>
    ${h >= 18 ? `<path d="M${f(x - 0.2)} ${f(y + h * 0.5)}h${f(w + 0.4)}v.6h-${f(w + 0.4)}z" fill="#f8e8c6" stroke="${INK}" stroke-width=".12"/>` : ''}<path d="M${f(x)} ${f(y + h - 1.2)}h${f(w)}v1.2h-${f(w)}z" fill="#3a1f22" opacity=".2"/>`;
}
/** Kolumna z marmuru: kanelury, kapitel i baza. */
const column = ([x, y, w, h]: number[]) => `<path d="${[0.2, 0.4, 0.6, 0.8].map((k) => `M${(x + w * k).toFixed(2)} ${y + 1.4}v${(h - 2.4).toFixed(2)}`).join('')}" stroke="${INK}" stroke-width=".18" opacity=".45"/><path d="M${x - 0.6} ${y}h${w + 1.2}l-.6 1.3h-${w}zM${x - 0.5} ${y + h - 0.9}h${w + 1}v.9h-${w + 1}z" fill="#fff6e2" stroke="${INK}" stroke-width=".15"/>`;
const CSS = `${paints.map(([, k], i) => `${k.split(' ').map((c) => `.${c}`).join(',')}{fill:url(#p${i})}`).join('')}
  .o{filter:url(#v)}.w{fill:none;stroke:#f6e4bd;stroke-width:.55}.l{fill:none;stroke:#4b2b1c;stroke-width:.9;stroke-linecap:round;opacity:.5}.lw{fill:none;stroke:#fff4de;stroke-width:1;stroke-linecap:round;opacity:.75}.a-smoke{opacity:.55;filter:url(#s)}`;
const DEFS = `${paints.map(([c], i) => lit(`p${i}`, c)).join('')}${pen('v', 1.1, 0.14, 0.6, 0.35)}${textures(1)}${LANDSCAPE_DEFS}${brush('b', '.05 .12', 0.3)}
  <filter id="s" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.6"/></filter>
  <linearGradient id="gd" x2="1" y2="1"><stop stop-color="#fbe9b4"/><stop offset=".35" stop-color="#c99a45"/><stop offset=".55" stop-color="#f3d98f"/><stop offset="1" stop-color="#7c5620"/></linearGradient>
  <radialGradient id="vg" cy=".45" r=".72"><stop offset=".6" stop-color="#4a2a14" stop-opacity="0"/><stop offset="1" stop-color="#4a2a14" stop-opacity=".5"/></radialGradient><linearGradient id="sun" x2="1" y2=".7"><stop stop-color="#ffdf9a" stop-opacity=".34"/><stop offset=".5" stop-color="#ffdf9a" stop-opacity="0"/><stop offset="1" stop-color="#2b1c3a" stop-opacity=".2"/></linearGradient>`;
/** łukowe okno, `i`: odstęp od krawędzi pola */
const windowPath = (i: number) => `M${i} ${80 - i}V${32 - i / 3}C${i} ${11 + i / 2} 24 ${i} 50 ${i}S${100 - i} ${11 + i / 2} ${100 - i} ${32 - i / 3}V${80 - i}Z`;

/** Winieta bez ruchu: rożen stoi w położeniu startowym. */
const still = (vig: string) => vig.replace(/data-spit="(\S+) (\S+) (\S+)[^"]*"/g, 'transform="translate($1 $2) rotate($3)"');

/** Na farbę każdego kształtu z klasą `o` idą szczegóły: faktura materiału, architektura ścian, kamienne obramienia okien i drzwi. */
const detailed = (art: string, wide: boolean) => art.replace(/<(?:path|ellipse|circle|rect)\b[^>]*\bclass="([^"]*)\bo"[^>]*\/>/g, (tag, k: string) => {
  const c = k.trim().split(' ')[0], m = MAT.get(c), d = / d="([^"]*)"/.exec(tag)?.[1] ?? '', t = wide && d && !tag.includes('transform') ? tag.replace('/>', `${toEdges(d)}/>`) : tag, bare = t.replace(/ (?:fill|filter)="[^"]*"/g, '');
  if (c === 'c-dark' || c === 'd-dark') return /^M[^c]*[hHvV][^c]*z$/.test(d) ? bare.replace(/class="[^"]*"/, 'class="w"') + t : t;
  const box = wallOf(d);
  if (/^[cd]-marble$/.test(c) && box && box[2] <= 6 && box[3] >= 10) return t + column(box);
  if (!m) return t;
  return t + bare.replace(/class="[^"]*"/, 'art'.includes(m) ? `fill="url(#t${m})" filter="url(#wb)"` : `filter="url(#f${m})"`) + (m === 'a' && box && box[2] >= 6 && box[3] >= 8 && box[2] < 70 ? architecture(box) : '');
});

/** Winiety z kolorami i grubym konturem wpisanymi w rysunek (Sycylia): kontur znika, a jaskrawe farby dostają ziemisty ton i światło. */
function inlinePaint(vig: string): [art: string, defs: string] {
  const used = new Set<string>();
  const art = vig.replace(/<(?:path|circle|ellipse|rect|polygon)\b[^>]*>/g, (tag) => {
    const fill = /\bfill="#([0-9a-f]{6})"/i.exec(tag)?.[1].toLowerCase();
    if (!fill) return tag.replace(/stroke="#241a22"/g, 'stroke="#4b2b1c" opacity=".5"');
    used.add(fill);
    return tag.replace(/ stroke="#241a22"| stroke-width="[^"]*"| stroke-linejoin="[^"]*"/g, '').replace(/\bfill="#[0-9a-f]{6}"/i, `class="o" fill="url(#x${fill})"`);
  });
  return [art, [...used].map((c) => lit(`x${c}`, c === '241a22' ? '#43291d' : mix(`#${c}`, '#a07a48', 0.26))).join('')];
}

const made = new Map<string, string>();
/** Miniatura jako adres data:; `wide`: cały obraz 320 × 200 bez łukowej ramy (duża karta, książka miasta). */
export const miniature = (vig: string, wide = false): string => signedVig(vig, () => paintVig(vig, wide));
function paintVig(vig: string, wide: boolean): string {
  const key = `${wide}${city().style.accent}${vig}`;
  let u = made.get(key);
  if (u) return u;
  let h = 7;
  for (let i = 0; i < vig.length; i += 11) h = (h * 31 + vig.charCodeAt(i)) >>> 0;
  const y = 46 + (h % 7);
  const [art, inks] = vig.includes('stroke="#241a22"') ? inlinePaint(vig) : [vig, ''];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${wide ? '-14 0 128 80' : '0 0 100 80'}" width="${wide ? 1600 : 400}" height="${wide ? 1000 : 320}"><style>${CSS}</style><defs>${DEFS}${inks}
    <clipPath id="c"><path d="${windowPath(2.6)}"/></clipPath></defs>
    ${wide ? '<g>' : `<path d="${windowPath(0.4)}" fill="url(#gd)"/><path d="${windowPath(2)}" fill="#5f3f18"/><g clip-path="url(#c)">`}<g filter="url(#b)">${landscape(h, y, /[cd]-(roof|brick|marble|trullo|wall)\b/.test(vig) && !/c-(sheep|cow|buffalo|pig|vine|water)\b/.test(vig))}
      ${detailed(still(art), wide)}</g>
      <path d="M-14 0H114V80H-14Z" fill="url(#sun)"/><path d="M-14 0H114V80H-14Z" fill="url(#vg)"/></g></svg>`;
  made.set(key, (u = `data:image/svg+xml,${encodeURIComponent(svg)}`));
  return u;
}

/** Wnętrze winiety (pole 100 × 80): w motywie miniatura, poza nim sam rysunek bez ruchu. */
export const vigArt = (vig: string) => (DOLCE ? `<image href="${miniature(vig)}" width="100" height="80"/>` : still(vig));

/** Winieta jako cały obraz sceny 320 × 200. */
export const vigScene = (vig: string) => `<image class="mini" href="${miniature(vig, true)}" width="320" height="200"/>`;

/** farby i filtry dużej sceny: kreska z ręki na całej warstwie, kreskowanie stałej grubości gasnące ku światłu */
const SCENE_DEFS = `${pen('ly', 2, 0.12, 1.35, 0.16)}<filter id="sky" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="5 2.5"/></filter>
  ${LANDSCAPE_DEFS.match(/<filter id="lk".*?<\/filter>/s)![0].replace('"lk"', '"lk2"').replace('.022 .075', '.009 .03')}
  <pattern id="uh" patternUnits="userSpaceOnUse" width="2.1" height="2.1" patternTransform="rotate(38)"><path d="M.5 0V2.1" stroke="${INK}" stroke-width=".3"/></pattern>
  <linearGradient id="fade" x2="1" y2="1"><stop offset=".42" stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="mh" maskContentUnits="objectBoundingBox"><path d="M0 0H1V1H0Z" fill="url(#fade)"/></mask>`;
const SHAPES = 'path,ellipse,circle,rect,polygon';
/** faktura dużego kształtu sceny z jego barwy: zieleń → liście, błękit → woda, czerwona prosta połać → dachówki, piaskowa ściana → tynk */
function matter(hex: string, e: Element): string {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)), max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  const path = e.getAttribute('d') ?? '', num = (k: string) => +(e.getAttribute(k) ?? 0);
  const [x0, x1, y1, y0] = path ? extent(path) : [0, num('width') || 2 * (num('rx') || num('r')), num('y') + num('height'), num('y')], w = x1 - x0, h = y1 - y0;
  if (w < 14 || e.hasAttribute('opacity')) return ''; // przejrzyste kształty to światło i cień
  if (g === max && d > 24) return h > 24 || /[csqta]/i.test(path) ? 'l' : ''; // markiza i szyld bez liści
  if (b === max && d > 24 && g > r + 8) return d > 44 && y0 >= 90 ? 'w' : w <= 280 && h > 30 && /[csqtal]/i.test(path) ? 'k' : ''; // woda jest żywa i leży nisko; blade pasma gór i chmury nocy bez fal
  if (r === max && w > 34 && h < 60 && r < 200 && r - b > 60 && r - g < 75 && g < 135 && !/[csqta]/i.test(path)) return 't'; // lada, blat, półka
  if (r === max && w > 34 && !/[csqta]/i.test(path)) return r - g > 70 && g < 120 ? (/l/i.test(path) ? 'r' : h > 24 ? 'a' : '') : r > 170 && d < 110 ? 'p' : '';
  return '';
}
/** Duża scena miejsca (320 × 200) piórkiem i akwarelą. Każda warstwa pop-upu to jeden gotowy obrazek, więc filtry liczą się raz,
 *  a warstwy dalej przesuwają się względem siebie. */
export function paintScene(svg: string): string {
  if (!DOLCE || svg.includes('class="mini"')) return svg;
  const box = document.createElement('div');
  box.innerHTML = svg;
  const root = box.querySelector('svg'), layers = root ? [...root.querySelectorAll('[data-layer]')] : [];
  if (!root || !layers.length) return svg;
  const shared = [...root.querySelectorAll('defs')].map((d) => d.innerHTML).join('');
  const { style: { sky: [top, , low] }, seed } = city();
  const xml = new XMLSerializer(), tex = textures(2.2);
  layers.forEach((layer, n) => {
    const used = new Set<string>();
    for (const e of layer.querySelectorAll('[filter]')) e.removeAttribute('filter');
    // dawniejsze postacie (głowa to kółko w kolorze c-pork): ludzka karnacja i twarz
    for (const e of layer.querySelectorAll('circle.c-pork')) {
      const r = +e.getAttribute('r')!, cy = +e.getAttribute('cy')!;
      if (r < 3.6 || cy > -15 || +(e.getAttribute('cx') ?? 0)) continue;
      for (const s of e.parentElement!.querySelectorAll('.c-pork')) { s.removeAttribute('class'); s.setAttribute('fill', '#dba57c'); }
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = face(cy, r); e.after(g);
    }
    for (const e of layer.querySelectorAll(SHAPES)) {
      if (e.closest('defs,clipPath,mask')) continue;
      const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.getAttribute('fill') ?? e.closest('[fill]')?.getAttribute('fill') ?? '')?.[1].toLowerCase();
      if (!hex && !e.matches('.o')) continue;
      if (hex) {
        const c = hex.length === 3 ? [...hex].map((x) => x + x).join('') : hex;
        used.add(c); e.setAttribute('fill', `url(#x${c})`);
      }
      const m = n && hex ? matter(hex.length === 3 ? [...hex].map((x) => x + x).join('') : hex, e) : '';
      if (m) {
        const t = e.cloneNode(false) as Element;
        t.removeAttribute('class');
        if ('art'.includes(m)) { t.setAttribute('fill', `url(#t${m})`); t.setAttribute('filter', 'url(#wb)'); } else { t.setAttribute('fill', '#000'); t.setAttribute('filter', `url(#f${m})`); }
        t.setAttribute('stroke', 'none'); e.after(t);
      }
      const see = +(e.getAttribute('opacity') ?? 1);
      if (n && (see < 0.6 || e.matches('.a-smoke'))) { if (e.matches('circle,ellipse')) e.setAttribute('filter', 'url(#s)'); continue; } // poświata i cień: miękko, bez konturu
      if (!n) continue; // niebo: same rozlane plamy
      const box = e.getAttribute('d') ? extent(e.getAttribute('d')!) : [0, 2 * +(e.getAttribute('r') ?? e.getAttribute('rx') ?? 9)];
      if (box[1] - box[0] < 7) { if (!e.hasAttribute('stroke')) { e.setAttribute('stroke', INK); e.setAttribute('stroke-width', '.22'); } continue; } // drobiazgi bez kreskowania
      const hatch = e.cloneNode(false) as Element;
      hatch.removeAttribute('class'); hatch.setAttribute('fill', 'url(#uh)'); hatch.setAttribute('mask', 'url(#mh)'); hatch.setAttribute('opacity', '.42');
      e.after(hatch);
      if (!e.hasAttribute('stroke')) { e.setAttribute('stroke', INK); e.setAttribute('stroke-width', '.3'); e.setAttribute('stroke-linejoin', 'round'); }
    }
    const art = [...layer.childNodes].map((e) => xml.serializeToString(e)).join('');
    const inks = [...used].map((c) => lit(`x${c}`, mix(`#${c}`, '#c79a55', 0.1))).join('');
    const img = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -20 360 240" width="1440" height="960"><style>${CSS}.o{filter:none}</style><defs>${DEFS.replace(textures(1), tex)}${SCENE_DEFS}${shared}${inks}</defs><g class="vig scene" filter="url(#ly)">${n ? art : `<g transform="translate(-24 -15) scale(1.15)" filter="url(#sky)">${art}</g><g filter="url(#sky)">${art}</g><path d="M-20 -20H340V130H-20Z" filter="url(#lk2)" opacity=".75"/><linearGradient id="hour" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".55" stop-color="${[low, mix(low, '#ffffff', 0.3), '#f0a860'][seed % 3]}"/></linearGradient><path d="M-20 -20H340V220H-20z" fill="url(#hour)" opacity=".26"/>`}</g></svg>`;
    layer.innerHTML = `<image class="mini" x="-20" y="-20" width="360" height="240" href="data:image/svg+xml,${encodeURIComponent(img)}"/>`;
  });
  return box.innerHTML;
}
