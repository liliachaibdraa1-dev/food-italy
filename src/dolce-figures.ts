// Ludzie, lokale i zastawa stołowa dużych scen w motywie „Dolce Vita”: te same miejsca i wymiary co klocki z regions/flat/scenes
// (figures.ts, citta.ts), ale rysunek jak na obrazach renesansu: twarze, fałdy, pilastry, posadzka w perspektywie, majolika.
// Barwy sześciocyfrowe paintScene (miniature.ts) zamienia na laserunek z konturem; ośmiocyfrowe zostają jak są (drobne światła i cienie).
import { city, friezeArt, type CityStyle } from './city-style';
import { mix } from './dolce-dishes';
import { DOLCE } from './theme';

const f = (n: number) => +n.toFixed(2);
const INK = '#4b2b1cff';

/** Rysy twarzy na głowie o środku (0, cy) i promieniu r, lekko w trzy czwarte ku prawej. */
export const face = (cy: number, r: number) => { const k = r / 4.2, p = (x: number, y: number) => `${f(x * k)} ${f(cy + y * k)}`, w = (n: number) => f(n * k);
  return `<path fill="#7a3a2438" d="M${p(-4, -0.6)}Q${p(-3.8, 3.6)} ${p(0, 4.2)}Q${p(-2.2, 2)} ${p(-2.5, -1)}z"/><path fill="#fff0d266" d="M${p(0.6, -2.6)}Q${p(3.2, -2.4)} ${p(3, 0)}Q${p(1.8, -1.6)} ${p(0.6, -2.6)}z"/>
  <ellipse cx="${w(-1.7)}" cy="${f(cy + 1.1 * k)}" rx="${w(0.85)}" ry="${w(0.6)}" fill="#c8482a4d"/><ellipse cx="${w(2.4)}" cy="${f(cy + 1.1 * k)}" rx="${w(0.75)}" ry="${w(0.6)}" fill="#c8482a4d"/>
  <path d="M${p(-2, -1.1)}q${w(0.7)} ${w(-0.6)} ${w(1.5)} ${w(-0.1)}M${p(1.1, -1.2)}q${w(0.7)} ${w(-0.5)} ${w(1.4)} ${w(0.1)}" stroke="${INK}" stroke-width="${w(0.36)}" fill="none" stroke-linecap="round"/>
  <ellipse cx="${w(-1.2)}" cy="${f(cy - 0.2 * k)}" rx="${w(0.46)}" ry="${w(0.4)}" fill="#2a1810ff"/><ellipse cx="${w(1.8)}" cy="${f(cy - 0.2 * k)}" rx="${w(0.42)}" ry="${w(0.4)}" fill="#2a1810ff"/>
  <path d="M${p(0.6, -0.5)}q${w(0.7)} ${w(1.1)} ${w(0.3)} ${w(1.5)}q${w(-0.4)} ${w(0.2)} ${w(-0.7)} 0" stroke="#7a3a24ff" stroke-width="${w(0.3)}" fill="none" stroke-linecap="round"/><path d="M${p(-0.5, 2.2)}q${w(0.9)} ${w(0.5)} ${w(1.9)} 0" stroke="#96301fff" stroke-width="${w(0.5)}" fill="none" stroke-linecap="round"/>`; };

const SKINS = ['#e0ad86', '#d39a70', '#c98a62'];
const HAIRS = ['#4a2a18', '#7a4a24', '#33201a'];
const hats = (hair: string): Record<string, string> => ({
  hair: `<path fill="${hair}" d="M-4.500-33.600c-1.700-9.800 10.700-9.800 9 0-.1-2.400-.7-4-1.700-5-1.900 1-4 .9-5.300.2-1 1-1.700 2.500-2 4.800z"/><path d="M-3.400-39c2-1.600 4.600-1.700 6.600-.4M-4-36.800c.3-1 .8-1.700 1.500-2.200" stroke="#e6b87a99" stroke-width=".35" fill="none"/>`,
  bun: `<circle cx="-3.600" cy="-39.600" r="2.500" fill="${hair}"/><path fill="${hair}" d="M-4.500-32.600c-1.800-10.600 10.600-10.600 9.100-1.400-.6-2.600-1.500-4.200-2.800-5-2 .3-3.600 1.200-4.500 2.600-.6 1-1 2.300-1.800 3.800z"/><path d="M-4.800-37.600Q0-42.400 4.500-37.800" stroke="#d9a73aff" stroke-width=".6" fill="none"/><path d="M-5.200-40.800q1.200-1.400 2.800-.4" stroke="#e6b87a99" stroke-width=".35" fill="none"/>`,
  cap: `<path fill="${hair}" d="M-4.500-33.800c-.4-2-.3-3.600.3-4.800h8.400c.6 1.200.7 2.600.3 4.200-.6-1.600-1-2.400-1.600-3h-5.600c-.8.800-1.400 2-1.800 3.600z"/><path fill="#8f2f2a" d="M-5.600-38c-1-6.400 11.600-6.800 11.400-.4-3.400-1-8-.9-11.400.4z"/><path fill="#6b1a22" d="M-5.800-37.600c3.600-1.700 8.200-1.800 11.800-.5l-.2 1.300c-3.600-1-7.800-.9-11.400.5z"/>`,
  straw: `<path fill="${hair}" d="M-4.400-34c-.4-1.600-.3-2.800 0-3.600h8.800c.3.800.4 2 0 3.400l-1.400-2.200h-6z"/><path fill="#dcb45a" d="M-4.600-38c0-5.400 9.200-5.400 9.200 0z"/><path fill="#e8c878" d="M-8.800-37.400q8.800-2.800 17.600 0-8.800 2.600-17.600 0z"/><path d="M-4.500-38.400q4.500-1.400 9 0" stroke="#8f2f2aff" stroke-width=".8" fill="none"/>`,
  scarf: '<path fill="#a8322a" d="M-4.800-33.200c-1.700-10.200 11.300-10.200 9.600 0-.5-2.600-1.400-4.200-2.600-5-2-.5-4-.4-5.200.4-.9 1-1.500 2.600-1.800 4.600zM-4.600-34.600l-3 3.800 4-1.300z"/><path d="M-3.600-39.400q3.600-2 7.200 0" stroke="#f0c0a099" stroke-width=".4" fill="none"/>',
  cook: `<path fill="${hair}" d="M-4.400-34c-.4-1.600-.3-2.800 0-3.600h8.800c.3.800.4 2 0 3.400l-1.300-2.200h-6.200z"/><path fill="#fbf4e4" d="M-4.600-38c-3.400-6 2.600-9.400 4.600-7.200 2-2.200 8 1.200 4.600 7.200z"/><path fill="#fffaf0" d="M-4.800-38.600h9.600v2h-9.600z"/><path d="M-2.400-39.200q-1-2.400-.4-4.400M1-39.200q.4-2.600-.2-5M3-39.400q1-1.800.8-3.600" stroke="#8a745a99" stroke-width=".35" fill="none"/>`,
});

export interface Look { top: string; legs: string; skirt?: boolean; hat: string; apron?: boolean; arms: number[][] }
/** Człowiek, ok. 41 wysokości, stopami w (0, 0); `seed` dobiera karnację i włosy. */
export function manArt({ top: dye, legs, skirt, hat, apron, arms }: Look, seed: number): string {
  const top = apron || !/^#[0-9a-f]{6}$/i.test(dye) ? dye : mix(dye, city().style.cloth, 0.38); // stroje w tonie regionu
  const n = Math.abs(Math.round(seed)), skin = SKINS[n % 3], hair = HAIRS[(n >> 1) % 3];
  const low = skirt
    ? `<path fill="${legs}" d="M-4.600-19h9.200c.8 7 2.600 13 5.400 18.400-5 1.500-15 1.500-20 0 2.800-5.400 4.600-11.400 5.400-18.400z"/><path d="M-2.600-17q-.8 9-3.800 16.400M0-17v17M2.600-17q.8 9 3.800 16.400" stroke="${INK}" stroke-width=".4" opacity=".55" fill="none"/><path d="M-1.400-16.500q-.4 8-1.600 15.600M4-14q1 6 3 11.500" stroke="#fff0d2ff" stroke-width=".5" opacity=".35" fill="none"/><path d="M-9.600-1.500q9.600 2 19.200 0" stroke="#d9a73aff" stroke-width=".7" fill="none"/>`
    : `<path fill="${legs}" d="M-4.800-18h9.600l.5 7-.8 10h-2.700l-1.800-11-1.800 11h-2.700l-.8-10z"/><path d="M-2.800-14l-.6 12M3-14l.5 12" stroke="#fff0d2ff" stroke-width=".4" opacity=".3"/><path fill="#3a2418" d="M-5-1.700h3.300v1.900h-4.600c0-1 .5-1.600 1.300-1.900zM1.700-1.700h3.300c.8.300 1.300.9 1.300 1.900h-4.600z"/>`;
  const sleeve = ([ex, ey, hx, hy]: number[]) => { const s = ex < 0 ? -1 : 1, x = s * 4.5, a = Math.atan2(hy - ey, hx - ex), cx = f(hx - Math.cos(a) * 1.8), cy = f(hy - Math.sin(a) * 1.8);
    return `<path d="M${x}-28.200Q${ex} ${ey} ${cx} ${cy}" stroke="${INK}" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M${x}-28.200Q${ex} ${ey} ${cx} ${cy}" stroke="${top}" stroke-width="3.400" stroke-linecap="round" fill="none"/><path d="M${x}-29.200Q${ex} ${f(ey - 1)} ${cx} ${f(cy - 0.9)}" stroke="#fff0d2ff" stroke-width=".7" opacity=".4" fill="none"/>
    <ellipse cx="${x}" cy="-28" rx="2.500" ry="2.900" fill="${top}"/><path d="M${f(x - 1)}-30q-.4 2 .2 4.200M${f(x + 0.8)}-30q.5 2 0 4.200" stroke="${INK}" stroke-width=".3" opacity=".5" fill="none"/><circle cx="${cx}" cy="${cy}" r="1.900" fill="#fbf4e4"/><ellipse cx="${hx}" cy="${hy}" rx="1.700" ry="1.450" fill="${skin}"/>`; };
  return `${low}<path fill="${top}" d="M-5.600-29.600q5.600-3.400 11.200 0c.6 4 .1 7.400-1 10.400l1.600 4.600q-6.200 1.700-12.400 0l1.600-4.600c-1.100-3-1.600-6.400-1-10.400z"/><path d="M-3.600-28q.4 5-.6 8.600M3.800-28q-.4 5 .6 8.600M-2.600-18.400l-.8 3.200M2.600-18.400l.8 3.200" stroke="${INK}" stroke-width=".35" opacity=".5" fill="none"/><path fill="#3a1f2233" d="M-5.600-29.600q1.800-1 2.600-1.200-.6 8 .4 16.700l-3.600-.4 1.600-4.700c-1.100-3-1.600-6.400-1-10.400z"/>
  ${apron ? '<path fill="#fbf4e4" d="M-3.400-27.500q3.400 1 6.800 0l1.600 9 .7 11.500q-5.700 1.500-11.400 0l.7-11.500z"/><path d="M-4.800-18.600h9.600M-2.400-17.500q-.8 5-1.200 9.800M.2-17.500v10.200M2.800-17.500q.8 5 1 9.600" stroke="#8a745a99" stroke-width=".4" fill="none"/>' : '<path fill="#5a3320" d="M-4.700-20h9.400v1.600h-9.400z"/><path fill="#e6b84aff" d="M-.7-20.200h1.500v2h-1.500z"/><path d="M0-29v8.500" stroke="#e6b84aff" stroke-width=".6" stroke-dasharray=".6 1"/>'}
  <path fill="${skin}" d="M-1.700-34h3.400l.7 4.200q-2.400 2-4.800 0z"/><path fill="#fbf4e4" d="M-3.600-30.600q3.600 2.400 7.200 0l.5 1.500q-4.100 2.400-8.200 0z"/><ellipse fill="${skin}" cy="-36" rx="3.850" ry="4.500"/>${face(-36, 4.2)}${hats(hair)[hat] ?? ''}
  ${arms.map(sleeve).join('')}`;
}

/** Sala lokalu w otworze a…b × T…y: belkowany strop, ściany boczne, posadzka w perspektywie i blask lampy (`glow`: id gradientu). */
function room(a: number, b: number, T: number, y: number, glow: string): string {
  const wall = city().style.room, W = b - a, d = Math.min(16, W * 0.1), top = T + 9, low = y - 17, mid = (a + b) / 2;
  const n = Math.max(4, Math.round(W / 22));
  const line = (k: number) => `M${f(a + W * k)} ${T}L${f(a + d + (W - 2 * d) * k)} ${top}`, tile = (k: number) => `M${f(a + d + (W - 2 * d) * k)} ${low}L${f(a + W * k)} ${y}`;
  const ks = Array.from({ length: n - 1 }, (_, i) => (i + 1) / n), rows = [0.18, 0.42, 0.7].map((k) => ({ yy: f(low + (y - low) * k), e: f(d * (1 - k)) }));
  return `<path fill="${wall}" d="M${a + d} ${top}h${W - 2 * d}V${low}h-${W - 2 * d}z"/><path fill="${mix(wall, '#1d0f0a', 0.3)}" d="M${a} ${T}l${d} 9V${low}L${a} ${y}z"/><path fill="${mix(wall, '#c99a6a', 0.16)}" d="M${b} ${T}l-${d} 9V${low}L${b} ${y}z"/><path fill="#5a3826" d="M${a} ${T}h${W}l-${d} 9h-${W - 2 * d}z"/><path fill="#c9a27a" d="M${a} ${y}l${d}-17h${W - 2 * d}l${d} 17z"/>
  <path d="${ks.map(line).join('')}" stroke="#2c1810ff" stroke-width="1.500" opacity=".7"/><path d="${ks.map(tile).join('')}${rows.map(({ yy, e }) => `M${f(a + e)} ${yy}H${f(b - e)}`).join('')}" stroke="#5a3320ff" stroke-width=".6" opacity=".7"/><path d="M${a + d} ${low - 14}h${W - 2 * d}M${a + d} ${low - 1}h${W - 2 * d}" stroke="#c99a45ff" stroke-width=".7" opacity=".55"/>
  ${glow ? `<circle cx="${mid}" cy="${top + 22}" r="${f(Math.min(62, W * 0.42))}" fill="url(#${glow})" opacity=".42"/>` : ''}<path fill="#1d0f0a40" d="M${a} ${T}h${W}v5h-${W}zM${a} ${T}h4v${y - T}h-4z"/>`;
}
/** Sala dla lokali rysowanych poza shop(). */
export const hall = (u: string, a: number, b: number, T: number, y: number) => (DOLCE ? room(a, b, T, y, `fm-sun-${u}`) : '');
/** Podpora przy otworze lokalu, 7 × (y − T), według architektury regionu. */
function pillar({ pillar: kind, stone, glaze: [g1, g2] }: CityStyle, px: number, y: number, T: number): string {
  const H = y - T, steps = (step: number, draw: (yy: number, i: number) => string) => Array.from({ length: Math.floor((H - 11) / step) }, (_, i) => draw(f(T + 5 + i * step), i)).join('');
  const light = mix(stone, '#fffaf0', 0.4), cap = `<path fill="${light}" d="M${px - 1.5} ${T}h10l-1.500 4h-7zM${px - 1.5} ${y}v-6h10v6z"/>`, shaft = (c: string, inset = 0) => `<path fill="${c}" d="M${px + inset} ${y - 6}V${T + 3}h${7 - 2 * inset}V${y - 6}z"/>`;
  if (kind === 'rustic') return shaft(stone) + `<path d="${steps(7, (yy, i) => `M${px} ${yy}h7M${px + (i % 2 ? 2.4 : 4.6)} ${yy}v7`)}" stroke="${INK}" stroke-width=".7" opacity=".6"/><path d="${steps(7, (yy) => `M${px + 0.4} ${yy + 1}h6`)}" stroke="#fff6dcff" stroke-width=".5" opacity=".7"/>` + cap;
  if (kind === 'stripe') return shaft('#f3ece0') + `<path fill="#4a4a4e" d="${steps(8, (yy) => `M${px} ${yy}h7v4h-7z`)}"/>` + cap;
  if (kind === 'brick') return shaft('#b5583a') + `<path d="${steps(3.2, (yy, i) => `M${px} ${yy}h7M${px + (i % 2 ? 2 : 4.8)} ${yy}v3.200`)}" stroke="#f0d2b0ff" stroke-width=".4" opacity=".75"/>` + cap;
  if (kind === 'timber') return shaft('#8a5a30') + `<path d="M${px + 1.8} ${T + 4}V${y - 6}M${px + 4.6} ${T + 4}V${y - 6}" stroke="#3a2010ff" stroke-width=".5" opacity=".6"/><path fill="${g2}" d="${steps(22, (yy) => `M${px + 3.5} ${yy + 6}l2 3-2 3-2-3z`)}"/><path fill="#6e4424" d="M${px - 1} ${T}h9v4h-9zM${px - 1} ${y}v-4h9v4z"/>`;
  if (kind === 'tile') return shaft('#fbf4e0') + `<path fill="${g1}" d="${steps(8, (yy) => `M${px + 3.5} ${yy}l2.800 4-2.800 4-2.800-4z`)}"/><path fill="${g2}" d="${steps(8, (yy) => `M${px + 3.5} ${yy + 2.4}l1.200 1.600-1.200 1.600-1.200-1.600z`)}"/>` + cap;
  if (kind === 'twist') return shaft(stone, 0.8) + `<path d="${steps(5, (yy) => `M${px + 0.8} ${yy + 4}q2.700.6 5.400-4`)}" stroke="${INK}" stroke-width=".8" opacity=".55" fill="none"/><path d="${steps(5, (yy) => `M${px + 1} ${yy + 5.2}q2.700.6 5-3.800`)}" stroke="#fffaf0ff" stroke-width=".7" opacity=".7" fill="none"/>` + cap;
  if (kind === 'slim') return shaft(light, 1.9) + `<path d="M${px + 2.8} ${T + 5}V${y - 7}" stroke="#fffdf4ff" stroke-width=".6"/><path fill="${g2}" d="M${px + 1.2} ${f(T + H * 0.5)}h4.600v2h-4.600z"/>` + cap;
  return shaft(stone) + `<path d="M${px + 2.2} ${T + 4}V${y - 9}M${px + 4.8} ${T + 4}V${y - 9}" stroke="${INK}" stroke-width=".4" opacity=".45"/>` + cap;
}
/** Arkady pod gzymsem: pachy łuków w górnych 10 jednostkach otworu a…b. */
function arcade({ arches, stone, glaze: [g1, g2] }: CityStyle, a: number, b: number, T: number): string {
  if (arches === 'none') return '';
  if (arches === 'brace') return `<path fill="#7a4e2a" d="M${a} ${T}h${b - a}v3h-${f(b - a - 32)}l-16 0-0 0H${a}zM${a} ${T}h16L${a} ${T + 15}zM${b} ${T}h-16l16 15z"/><path fill="#3a201033" d="M${a + 3} ${T + 3}h7l-7 6.500zM${b - 3} ${T + 3}h-7l7 6.500z"/>`;
  const n = Math.max(2, Math.round((b - a) / (arches === 'round' ? 40 : 26))), w = (b - a) / n, h = 10;
  const bays = Array.from({ length: n }, (_, i) => a + i * w);
  const curve = (x: number) => (arches === 'round' ? `A${f(w / 2)} ${h - 1.5} 0 0 0 ${f(x)} ${T + h}` : `Q${f(x + w * 0.96)} ${f(T + h * 0.35)} ${f(x + w / 2)} ${T + 1}Q${f(x + w * 0.04)} ${f(T + h * 0.35)} ${f(x)} ${T + h}`);
  return `<path fill="${stone}" d="${bays.map((x) => `M${f(x)} ${T}h${f(w)}v${h}${curve(x)}z`).join('')}"/><path d="${bays.map((x) => `M${f(x + w)} ${T + h}${curve(x)}`).join('')}" stroke="${arches === 'moor' ? g1 : g2}ff" stroke-width="${arches === 'moor' ? 1.6 : 0.9}"${arches === 'moor' ? ' stroke-dasharray="2.600 1.600"' : ''} fill="none"/>
  <path fill="${g1}" d="${bays.slice(1).map((x) => `M${f(x)} ${T + 1.6}l1.800 2.200-1.800 2.200-1.800-2.200z`).join('')}"/>${arches === 'gothic' ? `<path fill="${stone}" d="${bays.slice(1).map((x) => `M${f(x - 1.4)} ${T + h - 0.4}h2.800l-1.400 3z`).join('')}"/>` : ''}`;
}
/** Fasada lokalu wokół otworu: gzyms z ornamentem, podpory i arkady regionu; otwór zostaje w tym samym miejscu. */
export function shopFront(x: number, y: number, w: number, t: number, glow: string): string {
  const a = x + 10, b = x + w - 10, T = t + 36, { style } = city();
  const n = Math.floor(w / 12), k = w / (n * 24);
  return `${room(a, b, T, y, glow)}${arcade(style, a, b, T)}<path fill="${mix(style.stone, '#fffaf0', 0.45)}" d="M${x} ${T - 6}h${w}v6h-${w}z"/>${Array.from({ length: n }, (_, i) => `<g transform="translate(${f(x + i * 24 * k)} ${T - 5.800}) scale(${f(k)} .46)">${fine(friezeArt(style))}</g>`).join('')}${pillar(style, x + 2, y, T)}${pillar(style, b + 1, y, T)}`;
}
/** Drobny ornament bez laserunku i konturu paintScene (barwy ośmiocyfrowe). */
const fine = (art: string) => art.replace(/#[0-9a-f]{6}(?=")/gi, '$&ff');
/** Rama szyldu ze złoconego drewna wokół prostokąta. */
export const signFrame = (x: number, y: number, w: number, h: number) => `<path fill="#d9a73a" d="M${f(x - 2.4)} ${y - 2.4}h${f(w + 4.8)}v${h + 4.8}h-${f(w + 4.8)}z"/><path fill="#d9a73a" d="M${f(x + w / 2 - 9)} ${y - 2}q9-6.500 18 0z"/><path d="M${f(x - 1.2)} ${y - 1.2}h${f(w + 2.4)}" stroke="#fff0c0ff" stroke-width=".5"/>`;
export const signShine = (x: number, y: number, w: number, h: number) => `<path fill="none" stroke="#e6c06aff" stroke-width=".6" d="M${f(x + 1.4)} ${y + 1.4}h${f(w - 2.8)}v${h - 2.8}h-${f(w - 2.8)}z"/>`;

/** Butelka: szyjka z lakiem, etykieta z herbem, odblask po lewej. */
export const bottleArt = (x: number, y: number, c: string, label: string) => `<path fill="${c}" d="M${x - 4.5} ${y}v-13.500c0-3.600 2.700-3.800 2.700-7.500v-5h3.600v5c0 3.700 2.700 3.900 2.700 7.500v13.500z"/><path fill="#8f2f2aff" d="M${x - 2} ${y - 26.4}h4v4h-4z"/><path fill="${label}" d="M${x - 4.4} ${y - 12}h8.800v7h-8.800z"/><path d="M${x - 4.4} ${y - 11}h8.800M${x - 4.4} ${y - 6}h8.800" stroke="#b4893cff" stroke-width=".5"/><circle cx="${x}" cy="${y - 8.5}" r="1.300" fill="#8f2f2aff"/><path d="M${x - 3} ${y - 13.4}q.4-2.600 1.800-4.600M${x - 3.2} ${y - 1.2}v-3" stroke="#eef6e6ff" stroke-width=".7" stroke-linecap="round" opacity=".7" fill="none"/>`;
/** Kielich z cienkiego szkła weneckiego. */
export const gobletArt = (x: number, y: number, c: string) => `<path fill="#e8f1eccc" stroke="#6b8a8aff" stroke-width=".35" d="M${x - 4} ${y - 13.500}h8c.2 5.500-.8 7.900-3.400 8.500l-.2 3.600q2.400.3 3 1.400h-6.800q.6-1.100 3-1.400l-.2-3.600c-2.600-.6-3.600-3-3.400-8.500z"/><path fill="${c}" d="M${x - 3.6} ${y - 10.300}q3.600 1 7.200 0c-.3 3.600-1.500 4.800-3.600 4.800s-3.300-1.200-3.600-4.800z"/><path d="M${x - 2.5} ${y - 12.400}q-.2 3.600.8 5.400" stroke="#ffffffff" stroke-width=".6" opacity=".75" fill="none" stroke-linecap="round"/><ellipse cx="${x}" cy="${y - 3.4}" rx=".9" ry=".7" fill="#d9a73aff"/>`;
/** Brzeg talerza z majoliki: kobaltowa i złota obwódka z ornamentem. */
export const majolica = (x: number, y: number, r: number) => { const { style: { glaze: [a, b], frieze }, seed } = city(), dash = { dentil: '3 2.200', lozenge: '1.400 2.600', zigzag: '4.500 1.600', wave: '7 2 1.500 2', rosette: '.1 3.600' }[frieze], bead = frieze === 'rosette' || seed % 4 === 0;
  return `<ellipse cx="${x}" cy="${y}" rx="${f(r * 0.97)}" ry="${f(r * 0.205)}" fill="none" stroke="${b}ff" stroke-width=".9"/><ellipse cx="${x}" cy="${y}" rx="${f(r * 0.89)}" ry="${f(r * 0.183)}" fill="none" stroke="${a}ff" stroke-width="${bead ? 2.2 : 1.5}" stroke-dasharray="${bead ? '.1 3.600' : dash}"${bead ? ' stroke-linecap="round"' : ''}/><ellipse cx="${x}" cy="${y - 0.2}" rx="${f(r * 0.83)}" ry="${f(r * 0.166)}" fill="none" stroke="${seed % 2 ? b : a}ff" stroke-width=".5"/><path d="M${f(x - r * 0.86)} ${f(y + r * 0.06)}Q${f(x - r * 0.6)} ${f(y + r * 0.19)} ${f(x - r * 0.2)} ${f(y + r * 0.2)}" stroke="#ffffffff" stroke-width="1" opacity=".8" fill="none"/>`; };
/** Fałdy obrusa i haftowany brzeg na stole z przodu. */
export const folds = () => `<path d="M-4 175.200h328" stroke="#fffdf4ff" stroke-width="1.200"/><path d="M-4 177.400h328" stroke="${city().style.glaze[0]}ff" stroke-width=".9" stroke-dasharray="1.400 1.400"/><path fill="#4a2a1422" d="${[18, 74, 121, 183, 236, 291].map((x, i) => `M${x} 178q${i % 2 ? 5 : -4} 10 ${i % 2 ? 1 : -2} 22h${7 + (i % 3) * 2}q-5-10-3-22z`).join('')}"/><path fill="#fffdf466" d="${[34, 92, 142, 205, 254, 308].map((x, i) => `M${x} 178q${i % 2 ? -4 : 4} 10 0 22h5q-3-10-1-22z`).join('')}"/>`;
/** Nitki makaronu na kopcu: cienie między nimi, światło na grzbietach i kilka zwisających na talerz. */
export const strands = () => `<path d="M-27-1c7-12 22-18 38-14M-22 1c5-12 26-19 44-9M-15 3c1-12 20-19 40-8M-23-9c13 11 34 13 48 4M-17-14C-8-2 12 2 25-6M-7-18c3 11 16 16 28 13M4-20c-13 5-20 12-19 20M11-18c-13 4-20 12-19 20M20-14c-10 1-17 6-19 14" stroke="#7a3a14ff" stroke-width=".55" opacity=".6" fill="none" stroke-linecap="round"/><path d="M-25-6c8-10 20-13 32-11M-19-3c7-11 22-15 36-9M-12-15c4 8 14 12 26 11M0-19c-8 3-14 8-16 13M14-15c-7 2-12 6-13 11" stroke="#fff3c4ff" stroke-width=".75" opacity=".75" fill="none" stroke-linecap="round"/><path d="M-29-1q-6 1-6 4 3 1 6-1M29-1q7 1 5 4-4 1-7-1" stroke="#e9c878ff" stroke-width="1.500" fill="none" stroke-linecap="round"/>`;
