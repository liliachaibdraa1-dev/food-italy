// Grafika paszportu w motywie „Dolce Vita”: te same funkcje co w pixelart.ts, ale rysunki SVG kreską tuszem.
// Pieczątki regionów to ryciny z pejzażem z src/veduta.ts, odznaki to medale na wstążce, portret to marmurowa kamea
// (bóstwo zależy od rangi).
import './dolce.css';
import type { DishEntry } from '../data';
import { iconFor } from '../data';
import { dolceDish, dolceIcon } from '../dolce-dishes';
import { landscape } from '../veduta';
import { cameo } from '../art';
import { inkFor } from './pixelart';
import { STAMP_TEXT, type Badge } from './rules';
import type { PersonOpts } from '../pixel/engine';

const INK = '#1a1a1a', PAPER = '#fffdf8', SERIF = "'Bodoni Moda', Didot, Georgia, serif";
const PASTELS = ['#e0b3a0', '#e6c77f', '#a3ad80', '#93b1bf', '#b08394'];
/** kolor regionu z pieczątką na mapie posiadacza */
export const TINT: Record<string, string> = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [String(i + 1).padStart(2, '0'), PASTELS[(i * 2) % 5]]));

function svg(w: number, h: number, inner: string): SVGSVGElement {
  const box = document.createElement('div');
  box.innerHTML = `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  return box.firstElementChild as SVGSVGElement;
}
const text = (s: string, x: number, y: number, size: number, fill: string, more = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${SERIF}" font-size="${size}" fill="${fill}" ${more}>${s}</text>`;

let uid = 0;
/** Kształt pieczątki: prostokąt, zaokrąglony, ścięte rogi, wklęsłe rogi (jak ramka starej etykiety). */
const plate = (kind: number, i: number) => {
  const x = i, y = i, w = 144 - 2 * i, h = 96 - 2 * i, c = 9;
  if (kind === 1) return `M${x + c} ${y}h${w - 2 * c}a${c} ${c} 0 0 1 ${c} ${c}v${h - 2 * c}a${c} ${c} 0 0 1 ${-c} ${c}h${2 * c - w}a${c} ${c} 0 0 1 ${-c} ${-c}v${2 * c - h}a${c} ${c} 0 0 1 ${c} ${-c}Z`;
  if (kind === 2) return `M${x + c} ${y}h${w - 2 * c}l${c} ${c}v${h - 2 * c}l${-c} ${c}h${2 * c - w}l${-c} ${-c}v${2 * c - h}Z`;
  if (kind === 3) return `M${x + c} ${y}h${w - 2 * c}a${c} ${c} 0 0 0 ${c} ${c}v${h - 2 * c}a${c} ${c} 0 0 0 ${-c} ${c}h${2 * c - w}a${c} ${c} 0 0 0 ${-c} ${-c}v${2 * c - h}a${c} ${c} 0 0 0 ${c} ${-c}Z`;
  return `M${x} ${y}h${w}v${h}h${-w}Z`;
};
export function regionStamp(code: string, date: string | null): SVGSVGElement {
  const ink = inkFor(code), t = STAMP_TEXT[code] ?? { name: code, city: '' }, k = Number(code) % 4;
  return svg(144, 96, `<path d="${plate(k, 1.2)}" fill="none" stroke="${ink}" stroke-width="1.8"/><path d="${plate(k, 4.4)}" fill="none" stroke="${ink}" stroke-width=".6"/>
    ${text(t.name, 72, 18.5, 10, ink, 'letter-spacing="1.6"')}
    <svg x="12" y="24" width="120" height="40" viewBox="60 8 480 160" preserveAspectRatio="xMidYMid slice">${landscape(code, ink)}</svg>
    <path d="M12 24H132M12 64H132" stroke="${ink}" stroke-width=".7"/>
    ${text(date ?? 'VISTO', 72, 75.5, 9, ink, 'letter-spacing=".8"')}${text(t.city, 72, 86, 6, ink, 'letter-spacing="1.8"')}`);
}

/** Mała okrągła pieczątka spróbowanego dania. */
export async function dishStamp(d: DishEntry): Promise<SVGSVGElement> {
  const url = dolceDish(d.id);
  return svg(64, 64, `<circle cx="32" cy="32" r="30.5" fill="${PAPER}" stroke="${INK}" stroke-width="1.3"/><circle cx="32" cy="32" r="27.6" fill="none" stroke="${INK}" stroke-width=".6"/>
    ${url ? `<image href="${url}" x="12" y="12" width="40" height="40"/>` : `<svg x="12" y="12" width="40" height="40" viewBox="0 0 64 64">${dolceIcon(iconFor(d)) ?? ''}</svg>`}`);
}

/** gałązka lauru z lewej strony medalu; prawa to odbicie */
const laurel = (cx: number, cy: number, r: number, c: string) => {
  const half = Array.from({ length: 6 }, (_, i) => {
    const a = (110 + i * 24) * Math.PI / 180, x = Math.cos(a) * r, y = Math.sin(a) * r, deg = 110 + i * 24 + 90;
    return `<path d="M0 0C2-3 6-3 8 0C6 2 2 2 0 0Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg - 24}) scale(${r / 22})" fill="${c}" stroke="${INK}" stroke-width=".7"/>`;
  }).join('');
  return `<g transform="translate(${cx} ${cy})">${half}<g transform="scale(-1 1)">${half}</g></g>`;
};
const ring = (cx: number, cy: number, r: number, fill: string, lobes = 22) => {
  let d = '';
  for (let i = 0; i <= lobes; i++) { const a = (i / lobes) * Math.PI * 2, x = (cx + Math.cos(a) * r).toFixed(1), y = (cy + Math.sin(a) * r).toFixed(1), q = (r * Math.PI / lobes).toFixed(1); d += i ? `A${q} ${q} 0 0 1 ${x} ${y}` : `M${x} ${y}`; }
  return `<path d="${d}Z" fill="${fill}" stroke="${INK}" stroke-width="1"/>`;
};

/** Złota pieczęć na wstążce za komplet dań. */
export function goldSeal(label = '10'): SVGSVGElement {
  return svg(44, 52, `<path d="M15 32L9 51L15 47L20 51L23 34ZM29 32L35 51L29 47L24 51L21 34Z" fill="#bb6a50" stroke="${INK}" stroke-width="1"/>
    ${ring(22, 21, 18.5, '#c99f50')}<circle cx="22" cy="21" r="14.5" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/>${laurel(22, 21, 11, '#c99f50')}${text(label, 22, 25, 11, INK)}`);
}

const star = 'M0-13L3.200-4.400L12.400-4L5.200 1.700L7.700 10.600L0 5.500L-7.700 10.600L-5.200 1.700L-12.400-4L-3.200-4.400Z';
/** środek medalu: rysunek z dań, rzymska liczba albo prosty znak */
const GLYPH: Record<string, string> = {
  stamp: '@limone', cheese: '@forma', fork: '@spaghetti', cake: '@cannolo', cone: '@arancino', island: '@ficodindia', ten: '#X', fifty: '#L', boot: '#XX',
  compass: `<circle r="13" fill="${PAPER}" stroke="${INK}"/><path d="M0-12L3 0L0 12L-3 0Z" fill="#bb6a50" stroke="${INK}"/><path d="M-12 0L0-2.400L12 0L0 2.400Z" fill="#93b1bf" stroke="${INK}"/>`,
  star: `<path d="${star}" fill="#e6c77f" stroke="${INK}"/>`,
  crown: `<path d="M-13 8L-14-7L-7 0L0-11L7 0L14-7L13 8Z" fill="#e6c77f" stroke="${INK}"/><path d="M-13 11.500H13" stroke="${INK}"/><circle cx="-14" cy="-8" r="1.600" fill="${INK}"/><circle cy="-12" r="1.600" fill="${INK}"/><circle cx="14" cy="-8" r="1.600" fill="${INK}"/>`,
};
const METAL = { bronze: '#bb6a50', silver: '#d8d8d2', gold: '#c99f50' } as const;
/** Medal na wstążce; niezdobyty jest samym konturem. */
export function badgeSprite(b: Badge, on: boolean): SVGSVGElement {
  const g = GLYPH[b.glyph] ?? GLYPH.star, metal = on ? METAL[b.tier] : PAPER;
  const sign = g[0] === '@' ? `<svg x="16" y="25" width="32" height="32" viewBox="0 0 64 64">${dolceIcon(g.slice(1)) ?? ''}</svg>` : g[0] === '#' ? text(g.slice(1), 32, 48.5, g.length > 2 ? 18 : 22, INK) : `<g transform="translate(32 41)" stroke-width="1.100">${g}</g>`;
  return svg(64, 66, `<path d="M20 2H44L38 21H26Z" fill="${on ? '#a3ad80' : PAPER}" stroke="${INK}" stroke-width="1"/><path d="M27.500 2L30 21M36.500 2L34 21" stroke="${INK}" stroke-width=".7"/>
    ${ring(32, 41, 21.5, metal, 26)}<circle cx="32" cy="41" r="17.500" fill="${PAPER}" stroke="${INK}" stroke-width=".8"/>${sign}`);
}

/** Portret: kamea z bóstwem, które zależy od rangi (src/art.ts); `flip` obraca twarzą w prawo. */
export function avatar(hat: PersonOpts['hat'], flip = false): Element {
  const el = document.createElement('span');
  el.className = 'statue';
  el.innerHTML = cameo(hat ?? 'none', flip);
  return el;
}
