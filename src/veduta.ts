// „Veduta”: widok regionu w motywie „Dolce Vita” zamiast sceny 8-bit. Pejzaż z zabytkiem, taras z marmurową balustradą,
// cytryny w donicach i danie na cokole przed tarczą słońca, w ramie jak brzeg jedwabnej apaszki.
// Ta sama kreska co w dolce-dishes.ts: tusz, biel papieru, kilka spłowiałych pasteli.
// Sam pejzaż (landscape) rysuje też pieczątki regionów w paszporcie (src/passport/dolce.ts).
import './veduta.css';
import { dolceDish, dolceIcon } from './dolce-dishes';
import { iconFor } from './data';
import { regionName } from './strings';
import type { Dish } from './schema';

const INK = '#1a1a1a', PAPER = '#fffdf8';
const C = {
  rosa: '#e0b3a0', cotto: '#bb6a50', burro: '#e6c77f', ocra: '#c99f50', salvia: '#a3ad80', bosco: '#7f8c5c', cielo: '#93b1bf', aria: '#e3ebe8',
  sabbia: '#dcc6a0', malva: '#b08394', panna: '#f1e4ca', marmo: '#f3efe6', ombra: '#d9d4c8',
};
const n = (v: number) => String(Math.round(v * 10) / 10);
/** kształt z konturem */
const P = (d: string, fill: string, sw = 1.4) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
/** sama kreska */
const L = (d: string, sw = 1) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${sw}"/>`;
const D = (d: string) => `<path d="${d}" fill="${INK}"/>`;
const at = (x: number, y: number, s: string, k = 1) => `<g transform="translate(${n(x)} ${n(y)}) scale(${k})">${s}</g>`;
const box = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;
/** otwór z łukiem u góry; (x, y) to środek podstawy */
const arch = (x: number, y: number, w: number, h: number) => `M${n(x - w / 2)} ${n(y)}v${n(-(h - w / 2))}a${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(w)} 0V${n(y)}Z`;
const span = (k: number, f: (i: number) => string) => Array.from({ length: k }, (_, i) => f(i)).join('');

/* ---------- drzewa; (0, 0) to ziemia pod pniem ---------- */
const cypress = (h: number) => L('M0 0V-6', 2) + P(`M0 -4C${-h * 0.13} ${-h * 0.2} ${-h * 0.11} ${-h * 0.7} 0 ${-h}C${h * 0.11} ${-h * 0.7} ${h * 0.13} ${-h * 0.2} 0 -4Z`, C.bosco) + L(`M1 ${-h * 0.2}Q3 ${-h * 0.45} 0 ${-h * 0.72}`, 0.7);
const pine = (h: number) => P(`M-1.6 0Q0 ${-h * 0.4} -1 ${-h * 0.72}H1.4Q2.4 ${-h * 0.4} 2 0Z`, C.sabbia, 1) + L(`M0 ${-h * 0.5}L${-h * 0.2} ${-h * 0.74}M1 ${-h * 0.54}L${h * 0.22} ${-h * 0.76}`)
  + P(`M${-h * 0.44} ${-h * 0.7}C${-h * 0.48} ${-h * 0.9} ${-h * 0.2} ${-h} 0 ${-h}S${h * 0.48} ${-h * 0.9} ${h * 0.44} ${-h * 0.7}Q0 ${-h * 0.62} ${-h * 0.44} ${-h * 0.7}Z`, C.salvia);
const fir = (h: number) => L('M0 0V-6', 2) + P(`M0 ${-h}L${h * 0.17} ${-h * 0.66}H${h * 0.09}L${h * 0.23} ${-h * 0.36}H${h * 0.12}L${h * 0.29} -5H${-h * 0.29}L${-h * 0.12} ${-h * 0.36}H${-h * 0.23}L${-h * 0.09} ${-h * 0.66}H${-h * 0.17}Z`, C.bosco, 1.1);
const olive = L('M0 0C-2-6 3-9 0-14M0-9L6-15', 1.8) + P('M-14-14C-17-22-8-28-2-26C4-31 15-26 14-19C17-12 6-10 1-13C-5-9-12-9-14-14Z', C.salvia, 1.1) + D('M-6-19h2v2h-2ZM4-21h2v2h-2ZM8-16h2v2h-2Z');
const palm = (h: number) => L(`M0 0Q4 ${-h * 0.5} 0 ${-h}`, 2.6) + at(0, -h, P('M0 0C-6-9-15-9-20-1C-13-4-7-3 0 0C-8 0-15 5-15 13C-10 6-5 3 0 0C5 3 10 6 15 13C15 5 8 0 0 0C7-3 13-4 20-1C15-9 6-9 0 0C2-7-1-13-5-15C-5-9-3-5 0 0Z', C.bosco, 1));

/* ---------- budowle; (0, 0) to środek podstawy ---------- */
const wins = (x: number, y: number, k: number, rows = 1, dx = 8, dy = 10) => D(span(k * rows, (i) => box(x + (i % k) * dx, y + Math.floor(i / k) * dy, 2.6, 4.4)));
const house = (x: number, y: number, w: number, h: number, wall: string, roof = C.cotto) => P(box(x, y - h, w, h), wall, 1.1) + P(`M${x - 2} ${y - h}L${x + w * 0.5} ${n(y - h - w * 0.3)}L${x + w + 2} ${y - h}Z`, roof, 1.1) + wins(x + w / 2 - 5, y - h + 5, 2, h > 24 ? 2 : 1, 7);
const flat = (x: number, y: number, w: number, h: number, wall: string) => P(box(x, y - h, w, h), wall, 1.1) + P(box(x - 1.5, y - h - 3, w + 3, 3), C.cotto, 1) + wins(x + w / 2 - 5, y - h + 5, 2, Math.max(1, Math.floor(h / 13)), 7, 12);
const dome = (r: number, drum: number, fill: string, wall: string) => P(box(-r, -drum, r * 2, drum), wall) + L(span(5, (i) => `M${n(-r + (r * 2 * (i + 0.5)) / 5)} ${-drum + 4}V-4`), 1.4)
  + P(`M${-r - 2} ${-drum}C${-r - 1} ${n(-drum - r * 1.15)} ${n(-r * 0.4)} ${n(-drum - r * 1.4)} 0 ${n(-drum - r * 1.4)}S${r + 1} ${n(-drum - r * 1.15)} ${r + 2} ${-drum}Z`, fill)
  + L(`M0 ${n(-drum - r * 1.4)}V${-drum}M0 ${n(-drum - r * 1.4)}Q${n(-r * 0.7)} ${n(-drum - r)} ${n(-r * 0.6)} ${-drum}M0 ${n(-drum - r * 1.4)}Q${n(r * 0.7)} ${n(-drum - r)} ${n(r * 0.6)} ${-drum}`, 0.8)
  + P(box(-3, -drum - r * 1.4 - 8, 6, 8), PAPER, 1) + L(`M0 ${n(-drum - r * 1.4 - 8)}v-8M-2.5 ${n(-drum - r * 1.4 - 13)}h5`);
const campanile = (w: number, h: number, wall: string, spire = C.salvia, sh = 18) => P(box(-w / 2, -h, w, h), wall) + P(box(-w / 2 - 1.5, -h, w + 3, 4), PAPER, 1) + D(arch(-w / 4, -h + 18, w / 4, 9) + arch(w / 4, -h + 18, w / 4, 9))
  + L(`M${-w / 2} ${-h + 22}h${w}`) + P(`M${-w / 2} ${-h}L0 ${-h - sh}L${w / 2} ${-h}Z`, spire, 1.1) + L(`M0 ${-h - sh}v-6`);
const merlons = (x: number, y: number, w: number, k: number) => { const s = w / (k * 2 - 1); return `M${n(x)} ${n(y)}` + span(k, (i) => `v-5h${n(s)}v5${i < k - 1 ? `h${n(s)}` : ''}`); };
const tower = (x: number, w: number, h: number, wall: string, k = 3) => P(`${merlons(x, -h, w, k)}V0H${n(x)}Z`, wall, 1.2) + D(arch(x + w / 2, -h * 0.5, 3, 7));
const castle = (wall: string) => tower(-34, 15, 44, wall) + P(`${merlons(-19, -26, 38, 5)}V0H-19Z`, wall, 1.2) + tower(19, 15, 38, wall) + tower(-7, 16, 58, wall) + D(arch(-12, 0, 6, 10) + arch(13, -10, 3, 7));
const temple = P(box(-42, -5, 84, 5), PAPER) + span(6, (i) => P(`M${-36 + i * 13.4} -5L${-35.4 + i * 13.4} -36h5L${-30 + i * 13.4 + 0.2} -5Z`, C.panna, 1.1)) + P(box(-40, -42, 80, 6), C.panna) + P('M-43-42L0-58L43-42Z', PAPER) + L('M-30-44L0-54L30-44Z', 0.8);
const pantile = P(box(-22, -20, 44, 20), C.panna) + P('M-26-20L0-31L26-20Z', C.cotto) + D(arch(0, 0, 8, 13) + arch(-13, -5, 4, 8) + arch(13, -5, 4, 8));

const colosseum = P('M-50 0V-46Q-30-52-8-50V-38L2-37V-28L22-26V-20L50-17V0Z', C.panna) + L('M-50-16H50M-50-31H0')
  + D(span(10, (i) => arch(-45 + i * 10, -3, 5.4, 10)) + span(9, (i) => arch(-45 + i * 10, -18, 4.6, 7)) + span(5, (i) => arch(-45 + i * 10, -34, 4.4, 8)));
const duomoMilano = P('M-42 0V-26L-28-30V-38L-14-42V-50L0-60L14-50V-42L28-38V-30L42-26V0Z', C.rosa) + span(7, (i) => { const h = [28, 40, 52, 62, 52, 40, 28][i]; return P(`M${-44 + i * 14} 0V${-h}L${-42 + i * 14} ${-h - 13}L${-40 + i * 14} ${-h}V0Z`, PAPER, 1); })
  + D(arch(0, 0, 8, 17) + arch(-21, 0, 5, 11) + arch(21, 0, 5, 11)) + P('M-3.4-33a3.4 3.4 0 1 0 6.800 0a3.400 3.400 0 1 0-6.800 0Z', C.burro, 1);
const mole = P(box(-24, -22, 48, 22), C.panna) + wins(-19, -14, 6, 1, 7.4) + P(box(-18, -32, 36, 10), C.sabbia) + L(span(6, (i) => `M${-15 + i * 6} -32v10`), 1)
  + P('M-19-32C-17-52-8-60-4-64H4C8-60 17-52 19-32Z', C.salvia) + L('M0-64V-32M-10-33Q-9-52-2-63M10-33Q9-52 2-63', 0.8) + P(box(-4, -72, 8, 8), PAPER, 1) + P('M-2.600-72L0-100L2.600-72Z', C.panna, 1);
const twoTowers = P('M-13 0L-9.500-86H-2.500L-1 0Z', C.cotto) + P('M-10-86h8v-7h-8Z', C.sabbia, 1) + L('M-6-93v-6') + P('M8 0L15-46H23L20 0Z', C.cotto) + D(box(-7, -60, 2, 5) + box(-7, -36, 2, 5) + box(16, -28, 2, 5));
const portico = P(box(-46, -36, 92, 36), C.rosa) + P(box(-49, -40, 98, 4), C.cotto, 1.1) + span(6, (i) => P(arch(-38 + i * 15.2, 0, 11, 17), C.sabbia, 1)) + wins(-40, -31, 6, 1, 15.2);
const firenze = P(box(-50, -20, 74, 20), C.panna) + P('M-52-20L-13-30L26-20Z', C.cotto) + D(arch(-34, 0, 5, 11) + arch(-20, 0, 5, 11) + arch(-6, 0, 5, 11)) + at(-6, -22, dome(19, 11, C.cotto, PAPER)) + at(36, 0, P(box(-7, -72, 14, 72), PAPER) + L('M-7-18h14M-7-36h14M-7-54h14', 1) + D(arch(0, -58, 5, 10) + arch(0, -41, 4, 8) + arch(0, -23, 4, 8)) + P(box(-9, -75, 18, 3), C.cotto, 1));
const venezia = P(box(-44, -14, 50, 14), C.rosa) + D(span(7, (i) => arch(-39 + i * 7, 0, 3.6, 9))) + at(-52, 0, campanile(13, 62, C.cotto, C.salvia, 20)) + at(26, 0, P(box(-20, -16, 40, 16), PAPER) + D(arch(0, 0, 9, 13)) + at(0, -16, dome(15, 8, C.cielo, PAPER)));
const gondola = P('M-34-3C-28 6 22 6 31-5C32-10 30-14 33-17C35-10 37-5 33 0C22 11-28 11-36 0C-39-5-38-9-37-12C-36-8-36-5-34-3Z', INK, 1) + P('M-6-1h14l-2-6h-10Z', C.cotto, 1) + at(-20, 0, L('M0 0V-12', 3) + P('M-4-10h8l1-8h-10Z', PAPER, 1) + D('M-3-22a3 3 0 1 0 6 0a3 3 0 1 0-6 0Z') + P('M-6-24h12l-3-3h-6Z', C.burro, 1) + L('M4-14L18 8', 1.4));
const stacked = (cols: string[]) => flat(-44, 0, 18, 30, cols[0]) + flat(-27, 0, 16, 42, cols[1]) + flat(-12, 0, 18, 34, cols[2]) + flat(5, 0, 16, 48, cols[3]) + flat(20, 0, 20, 28, cols[0]);
const lighthouse = P('M-6 0L-4-44H4L6 0Z', PAPER) + P('M-5.400-12L-4.800-24H4.800L5.400-12Z', C.cotto, 1) + P(box(-6, -47, 12, 3), PAPER, 1) + P(box(-3.5, -55, 7, 8), C.burro, 1) + P('M-5-55L0-61L5-55Z', C.cotto, 1);
const trullo = (x: number, k = 1) => at(x, 0, P(box(-13, -15, 26, 15), PAPER) + P('M-16-15Q-6-24-2-40H2Q6-24 16-15Z', C.ombra) + L('M-12-19H12M-8-25H8M-5-31H5', 0.7) + P('M-2.500-41a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0Z', PAPER, 1) + D(arch(0, 0, 6, 10)), k);
const nuraghe = P('M-30 0L-24-22H-8L-6-30L-10-48H12L16-20H28L33 0Z', C.sabbia) + L('M-29-7H31M-26-15H29M-9-23H16M-8-31H14M-8-39H13M-18-7v7M-4-7v7M20-7v7M-12-15v8M6-15v8M24-15v8M2-23v8M-2-31v8M8-31v8M2-39v8', 0.7) + D(arch(4, 0, 7, 12));
const sassi = flat(-50, 0, 22, 18, C.panna) + flat(-30, 0, 20, 27, C.sabbia) + flat(-12, 0, 22, 20, PAPER) + flat(8, 0, 20, 30, C.panna) + flat(27, 0, 22, 19, C.sabbia) + flat(-38, -21, 18, 14, PAPER) + flat(12, -33, 18, 13, C.sabbia) + at(-8, -21, campanile(11, 42, C.panna, C.cotto, 9));
const urbino = P(box(-40, -36, 80, 36), C.cotto) + wins(-34, -28, 9, 2, 8, 13) + at(-15, 0, campanile(9, 56, C.sabbia, C.cotto, 20)) + at(15, 0, campanile(9, 56, C.sabbia, C.cotto, 20)) + P(box(-10.5, -42, 21, 42), PAPER) + span(3, (i) => P(arch(0, -4 - i * 13, 11, 10), C.ombra, 1));
const assisi = at(-6, 0, P(box(-26, -24, 52, 24), PAPER) + P('M-28-24L0-36L28-24Z', C.rosa) + L('M-4.500-16a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0-9 0Z', 1.2) + D(arch(0, 0, 7, 9))) + at(-40, 0, campanile(12, 50, C.panna, C.cotto, 8)) + P(box(20, -14, 44, 14), C.panna) + D(span(5, (i) => arch(25 + i * 8.5, 0, 5, 11)));
const trabocco = L('M-30 0L-24-22M-16 0L-14-22M4 0L2-22M18 0L14-22M-30-2L18-20M-30-20L18-2', 1.4) + P(box(-30, -25, 50, 3), C.sabbia, 1) + P(box(-18, -40, 22, 15), C.panna, 1.1) + P('M-21-40L-7-48L7-40Z', C.cotto, 1.1) + L('M6-25L44-46M6-30L40-14M44-46Q46-24 40-14', 1.2);
const chalet = P(box(-15, -14, 30, 14), PAPER) + P(box(-15, -24, 30, 10), C.ocra) + P('M-21-22L0-37L21-22Z', C.cotto) + wins(-9, -11, 3, 1, 7.6);
const farm = P(box(-20, -15, 40, 15), C.panna) + P('M-23-15L-16-24H16L23-15Z', C.cotto) + P(box(-6, -28, 12, 13), C.sabbia, 1.1) + P('M-8-28L0-33L8-28Z', C.cotto, 1.1) + D(arch(0, 0, 6, 9)) + wins(-15, -11, 1) + wins(12, -11, 1);
const palermo = P(box(-40, -24, 80, 24), C.sabbia) + D(span(8, (i) => arch(-34 + i * 9.8, -4, 4, 11))) + at(-26, -24, dome(8, 4, C.cotto, C.sabbia)) + at(-4, -24, dome(10, 5, C.cotto, C.sabbia)) + at(18, -24, dome(8, 4, C.cotto, C.sabbia)) + at(42, 0, campanile(12, 48, C.sabbia, C.salvia, 10));
const sail = P('M-13 0H13L9 6H-9Z', C.cotto, 1.1) + P('M0-2V-27L13-3Z', PAPER, 1.1) + P('M-2-3V-21L-11-3Z', C.burro, 1.1);
const vines = (x: number, y: number, k: number) => span(k, (i) => at(x + i * 12, y - i * 1.2, L('M0 0V-7', 1.2) + P('M-4.500-7a4.500 4 0 1 0 9 0a4.500 4 0 1 0-9 0Z', C.bosco, 0.9)));

/* ---------- tło ---------- */
const alps = (k = 1) => P(`M0 128V${88 - 6 * k}L46 ${62 - 12 * k}L82 ${84 - 8 * k}L128 ${46 - 16 * k}L176 ${88 - 8 * k}L226 ${58 - 12 * k}L268 86L330 ${54 - 14 * k}L384 ${88 - 6 * k}L430 ${52 - 16 * k}L484 ${86 - 8 * k}L530 ${56 - 12 * k}L600 86V128Z`, C.cielo)
  + P(`M128 ${46 - 16 * k}L108 ${62 - 12 * k}l9-1l6 6l8-6l9 6l7-3ZM430 ${52 - 16 * k}L412 ${66 - 12 * k}l9-2l7 6l8-6l8 5l7-3Z`, PAPER, 1)
  + P(`M226 ${58 - 12 * k}l-13 11l8-1l6 5l6-5l8 2ZM330 ${54 - 14 * k}l-14 11l9-1l6 5l6-5l9 2ZM46 ${62 - 12 * k}l-13 9l8 0l5 4l6-4l8 1ZM530 ${56 - 12 * k}l-13 10l8 0l6 4l6-4l9 1Z`, PAPER, 1);
const dolomiti = P('M0 128V84L30 80L38 40L52 36L60 62L74 30L88 26L98 74L150 86L200 82L212 50L226 46L234 76L300 88L362 80L372 42L386 38L396 58L410 24L426 20L436 50L450 34L462 72L540 84L552 54L566 52L574 78L600 84V128Z', C.rosa)
  + L('M44 44v24M80 36v30M218 54v20M380 46v26M418 30v34M456 44v20M558 60v18', 0.8);
const FURROWS = L('M84 146q30-5 62 0M156 152q22-4 46 0M398 150q30-5 60 0M452 143q26-4 54 0', 0.8);
const hills = (a: string, b: string) => P('M0 128V104Q70 76 150 100T310 98T470 96T600 100V128Z', a) + P('M0 162V118Q90 98 190 116T390 114T600 116V162Z', b) + FURROWS;
const plain = (a: string) => P('M0 162V112Q150 104 300 111T600 109V162Z', a) + FURROWS;
const sea = P('M0 96H600V160H0Z', C.cielo, 1) + L('M30 108q6-4 12 0t12 0M110 122q6-4 12 0t12 0M214 106q6-4 12 0t12 0M356 118q6-4 12 0t12 0M400 104q6-4 12 0t12 0M520 116q6-4 12 0t12 0M250 134q6-4 12 0t12 0M330 138q6-4 12 0t12 0', 0.9);
const cone = (x: number, w: number, h: number, fill: string, smoke = false) => P(`M${x - w} 128Q${x - w * 0.35} ${n(128 - h * 0.45)} ${x - w * 0.12} ${128 - h}L${n(x - w * 0.04)} ${133 - h}L${n(x + w * 0.05)} ${129 - h}L${n(x + w * 0.13)} ${131 - h}Q${x + w * 0.4} ${n(128 - h * 0.45)} ${x + w} 128Z`, fill)
  + (smoke ? L(`M${x} ${128 - h}c-6-8 6-11 0-19s6-9 1-14`, 1.1) : '');
const ground = (d: string, fill = C.salvia) => P(d, fill);
/** brzeg z lewej (l) albo z prawej (r) */
const shoreL = (fill: string) => ground('M0 160V108Q60 98 150 106Q214 112 240 160Z', fill);
const shoreR = (fill: string) => ground('M600 160V106Q540 96 450 106Q388 112 360 160Z', fill);
const cloud = (x: number, y: number, k = 1) => at(x, y, P('M-24 6C-32 6-31-4-22-4C-20-13-6-14-3-7C4-12 15-8 14-2C24-4 28 6 20 6Z', PAPER, 1.1), k);
const gulls = L('M0 0q4-4 7 0q3-4 7 0M20 8q3-3 6 0q3-3 6 0', 1.1);

interface Scene { sky: string; art: string; caption: string }
const V: Record<string, Scene> = {
  '01': { sky: C.aria, art: alps() + hills(C.salvia, C.burro) + at(142, 126, mole) + at(462, 104, castle(C.cotto), 0.66) + vines(392, 128, 5) + vines(476, 126, 6), caption: 'The Mole Antonelliana and the hills of the Langhe' },
  '02': { sky: C.aria, art: alps(1.5) + hills(C.salvia, C.panna) + at(146, 118, castle(C.sabbia)) + at(82, 124, fir(34)) + at(100, 128, fir(26)) + at(206, 128, fir(30)) + at(448, 124, chalet, 1.1) + at(404, 128, fir(30)) + at(498, 126, fir(40)) + at(518, 130, fir(28)), caption: 'A valley castle under the Alps' },
  '03': { sky: C.aria, art: alps(0.6) + P('M320 126V108H600V126Z', C.cielo, 1) + L('M400 116q6-4 12 0t12 0M520 118q6-4 12 0t12 0', 0.9) + plain(C.salvia) + at(148, 128, duomoMilano, 1.05) + at(462, 122, stacked([C.rosa, C.burro, C.panna, C.sabbia]), 0.6) + at(420, 124, cypress(44)) + at(504, 124, cypress(50)) + at(518, 126, cypress(36)), caption: 'The cathedral of Milan and the lakes' },
  '04': { sky: C.aria, art: dolomiti + hills(C.salvia, C.burro) + at(150, 118, campanile(12, 44, PAPER, C.cotto, 26)) + at(172, 118, house(0, 0, 26, 16, C.panna)) + at(98, 126, fir(36)) + at(118, 130, fir(26)) + at(456, 122, chalet, 1.1) + at(402, 128, fir(32)) + at(502, 126, fir(42)) + at(522, 130, fir(28)), caption: 'The Dolomites at dusk' },
  '05': { sky: C.panna, art: sea + ground('M60 124V112H236V124Z', C.sabbia) + at(150, 113, venezia, 1.08) + at(462, 126, gondola, 1.15) + L('M408 134V92M416 136V98M524 132V94', 3.2), caption: 'Venice from the lagoon' },
  '06': { sky: C.aria, art: P('M330 100L400 70L450 84L510 60L600 82V100Z', C.malva) + sea + shoreL(C.salvia) + at(154, 110, castle(PAPER), 0.95) + at(94, 110, pine(40)) + at(468, 124, sail, 1.3) + at(420, 112, sail, 0.8), caption: 'A white castle over the Gulf of Trieste' },
  '07': { sky: C.panna, art: sea + ground('M0 160V84Q40 74 70 92Q84 106 210 114Q232 122 240 160Z', C.salvia) + at(146, 116, stacked([C.rosa, C.burro, C.cotto, C.panna]), 1.02) + at(40, 82, pine(34)) + shoreR(C.salvia) + at(474, 106, lighthouse, 1.05) + at(512, 108, pine(48)) + at(384, 122, sail, 0.9), caption: 'Painted houses on the Riviera' },
  '08': { sky: C.panna, art: P('M0 116Q200 96 400 108T600 102V120H0Z', C.malva, 1) + plain(C.burro) + at(142, 128, twoTowers, 1.02) + at(96, 128, house(0, 0, 26, 24, C.rosa)) + at(166, 128, house(0, 0, 30, 20, C.sabbia)) + at(466, 128, portico, 1.02), caption: 'The two towers and the porticoes of Bologna' },
  '09': { sky: C.panna, art: hills(C.salvia, C.burro) + at(150, 126, firenze, 1.02) + at(462, 104, farm, 0.95) + at(424, 110, cypress(40)) + at(498, 106, cypress(44)) + at(512, 110, cypress(36)) + at(526, 114, cypress(30)), caption: 'Florence and its cypress hills' },
  '10': { sky: C.panna, art: hills(C.salvia, C.burro) + ground('M30 162Q70 100 150 100T270 162Z', C.salvia) + at(144, 104, assisi, 0.98) + at(424, 122, olive, 1.1) + at(464, 126, olive, 1.35) + at(508, 122, olive, 1.1) + at(76, 122, cypress(34)), caption: 'A hill town of white and pink stone' },
  '11': { sky: C.panna, art: hills(C.burro, C.salvia) + at(150, 124, urbino, 1.05) + at(466, 106, house(-14, 0, 28, 18, C.rosa)) + at(500, 122, olive, 1.1) + at(420, 118, cypress(38)) + at(434, 120, cypress(30)), caption: 'The ducal palace of Urbino' },
  '12': { sky: C.panna, art: hills(C.salvia, C.burro) + at(142, 126, P(box(-40, -20, 80, 20), C.panna) + P('M-22-20L0-29L22-20Z', PAPER) + L(span(6, (i) => `M${-18 + i * 7.2} -19V0`), 1.6) + at(0, -24, dome(20, 12, C.cielo, PAPER))) + at(84, 126, pine(52)) + at(462, 128, colosseum) + at(528, 128, pine(60)) + at(396, 126, pine(42)), caption: 'Rome, its dome, its pines and the Colosseum' },
  '13': { sky: C.aria, art: P('M0 128V96L60 74L110 88L170 34L196 52L222 44L280 90L340 80L400 100H600V128Z', C.cielo) + P('M170 34l-19 21l10-2l7 7l8-8l9 5l8-8Z', PAPER, 1) + P('M330 160V100H600V160Z', C.cielo, 1) + L('M388 142q6-4 12 0t12 0M530 124q6-4 12 0t12 0', 0.9) + ground('M0 160V116Q80 92 160 108T330 160Z', C.burro) + at(120, 104, castle(C.sabbia), 0.7) + at(466, 128, trabocco, 1.08), caption: 'The Gran Sasso and a trabocco on the Adriatic' },
  '14': { sky: C.aria, art: P('M0 128V92L70 66L130 86L200 58L280 92L360 62L430 86L510 60L600 88V128Z', C.malva) + hills(C.salvia, C.burro) + at(148, 124, temple, 0.95) + at(464, 118, farm, 1.05) + at(416, 124, olive, 1.1) + at(506, 122, cypress(40)), caption: 'Samnite stones and quiet hills' },
  '15': { sky: C.panna, art: cone(420, 168, 74, C.malva, true) + sea + shoreL(C.salvia) + at(150, 110, stacked([C.burro, C.rosa, PAPER, C.cotto]), 0.86) + at(86, 112, pine(64)) + at(470, 124, sail, 1.2) + at(520, 114, sail, 0.8), caption: 'Vesuvius over the Bay of Naples' },
  '16': { sky: C.panna, art: hills(C.burro, C.salvia) + at(148, 128, trullo(-30, 1.05) + trullo(30, 1.05) + trullo(0, 1.3)) + at(424, 124, olive, 1.15) + at(464, 128, olive, 1.5) + at(510, 124, olive, 1.15), caption: 'Trulli among the olive trees' },
  '17': { sky: C.panna, art: hills(C.sabbia, C.burro) + ground('M50 162L66 122H232L250 162Z', C.sabbia) + at(148, 126, sassi) + P('M380 162L420 96L448 104L474 82L504 100L540 92L572 162Z', C.panna) + L('M474 86l-6 22M420 100l4 18M504 102l-4 18', 0.8) + at(402, 128, cypress(30)), caption: 'The Sassi of Matera' },
  '18': { sky: C.panna, art: sea + ground('M0 160V92Q30 84 60 88H206L218 160Z', C.sabbia) + L('M70 100v34M112 104v36M160 98v40M196 104v30', 0.8) + at(140, 90, stacked([C.panna, C.rosa, C.burro, PAPER]), 0.66) + at(186, 90, campanile(10, 34, PAPER, C.cotto, 9)) + shoreR(C.salvia) + at(470, 108, palm(50)) + at(504, 110, palm(38)) + at(398, 124, sail, 0.9), caption: 'A cliff town above the Tyrrhenian Sea' },
  '19': { sky: C.panna, art: cone(300, 300, 92, C.malva) + P('M264 40Q290 34 300 41Q316 34 338 42L352 60l-12-5l-11 9l-12-10l-13 11l-13-11l-12 9l-12-9l-12 6Z', PAPER, 1) + hills(C.salvia, C.burro) + at(148, 124, temple, 1.02) + at(464, 126, palermo, 0.98) + at(402, 128, palm(44)), caption: 'A Greek temple, Arab domes and Etna' },
  '20': { sky: C.aria, art: sea + shoreL(C.burro) + at(146, 112, nuraghe, 1.1) + at(76, 110, olive, 1.2) + shoreR(C.sabbia) + P('M430 110Q436 82 456 84Q470 72 486 88Q506 90 508 110Z', C.rosa) + L('M456 88q-4 10 2 20M486 92q4 8 0 16', 0.8) + at(532, 108, pine(50)) + at(388, 120, sail, 0.9), caption: 'A nuraghe above the turquoise coves' },
};
const FALLBACK = '09';
const sceneOf = (code: string | undefined) => V[code ?? ''] ?? V[FALLBACK];

/** Sam pejzaż 600 × 160, bez nieba i ramy; `one` zamienia wszystko na jeden tusz (pieczątki). */
export function landscape(code: string, one?: string) {
  const art = sceneOf(code).art;
  if (!one) return art;
  return art.replace(/#[0-9a-f]{6}/g, (h) => (h === INK ? one : '#ffffff')).replace(/stroke-width="([\d.]+)"/g, (_, w: string) => `stroke-width="${n(+w * 1.7)}"`);
}

/* ---------- taras ---------- */
const lemon = (x: number, y: number) => P(`M${x - 4.6} ${y}Q${x - 4} ${y - 4.4} ${x} ${y - 4.4}Q${x + 4.4} ${y - 4} ${x + 6.4} ${y}Q${x + 4.4} ${y + 4} ${x} ${y + 4.4}Q${x - 4} ${y + 4.4} ${x - 4.6} ${y}Z`, C.burro, 1);
const lemonPot = P('M-13 0L-17-24H17L13 0Z', C.cotto) + P(box(-19, -29, 38, 6), C.cotto) + L('M-13-13Q-6-7 0-13T13-13', 1)
  + L('M0-29V-46', 2.4) + P('M-26-60C-32-76-14-90 0-88C14-92 32-78 27-62C30-48 12-40 0-44C-12-40-29-46-26-60Z', C.bosco) + L('M-14-70q5-6 10-1M4-78q6-4 10 2M-18-55q6-4 10 1M10-60q6-4 10 1M-4-62q5-5 9 0', 0.9) + lemon(-13, -62) + lemon(12, -70) + lemon(4, -52) + lemon(18, -54);
const baluster = P('M-4 0V-3H4V0ZM-3-3C-8-9-6-17-2.500-22V-26H2.500V-22C6-17 8-9 3-3Z', C.marmo, 1.1);
const terrace = P('M0 194H600V206H0Z', C.marmo) + span(26, (i) => { const x = 12 + i * 23; return x > 236 && x < 364 ? '' : at(x, 194, baluster); }) + P('M0 160H600V168H0Z', C.marmo) + L('M0 171H600', 0.8)
  + P('M250 154H350V206H250Z', C.marmo) + P('M244 146H356V154H244Z', PAPER) + P('M262 164H338V198H262Z', PAPER, 1) + at(300, 181, L('M-26 8C-14 12-6 6 0 8C6 6 14 12 26 8', 1) + D('M-1.600-6L0-10L1.600-6L5-6L2.400-3.400L3.400 0L0-2L-3.400 0L-2.400-3.400L-5-6Z') + L('M-8 4C-18 2-22-4-22-9M8 4C18 2 22-4 22-9M-14 1l-1-6M-19-3l-5-1M14 1l1-6M19-3l5-1', 1));

/* małe rzeczy na balustradzie; (0, 0) to poręcz */
const wine = P('M-6-24H6C7-14 4-10 0-10S-7-14-6-24Z', PAPER, 1.1) + P('M-6-18H6C5-13 3-11 0-11S-5-13-6-18Z', C.cotto, 1) + L('M0-10V-1M-5 0H5', 1.3);
const fiasco = P('M-2.500-34H2.500V-22C10-18 11-3 7 0H-7C-11-3-10-18-2.500-22Z', C.bosco, 1.2) + P('M-9.500-13H9.500C10-5 9-2 7 0H-7C-9-2-10-5-9.500-13Z', C.ocra, 1.1) + L('M-9-8H9M-8.600-4H8.600', 0.7);
const caffe = P('M-10 0h20l-3-2h-14Z', PAPER, 1.1) + P('M-6.500-12H6.500C6.500-5 4-2 0-2S-6.500-5-6.500-12Z', PAPER, 1.2) + L('M6.500-10C11-11 11-5 5.500-5M-2-15q-2-3 0-5t0-5M2-15q-2-3 0-5t0-5', 1);
const spritz = P('M-5.500-22H5.500L4 0H-4Z', PAPER, 1.1) + P('M-5-15H5L4 0H-4Z', C.ocra, 1) + L('M2-15L7-30', 1.2) + P('M-6-22a4 4 0 1 1 0 6Z', C.burro, 1);
const basket = P('M-14-10H14L10 0H-10Z', C.ocra, 1.1) + L('M-13-6H13M-11-3H11', 0.7) + lemon(-6, -13) + lemon(4, -14) + lemon(-1, -18);
const PROPS: Record<string, [string, string]> = {
  dolce: [caffe, basket], granita: [spritz, basket], pane: [fiasco, basket], street: [spritz, basket], pizza: [fiasco, spritz], prodotto: [basket, wine],
};

/* ---------- rama: brzeg apaszki ---------- */
const M = 14, BW = 600, BH = 206, FW = BW + 2 * M, FH = BH + 2 * M;
const lozenge = (x: number, y: number, fill: string, r = 4) => `<path d="M${x} ${y - r}L${x + r} ${y}L${x} ${y + r}L${x - r} ${y}Z" fill="${fill}" stroke="${INK}" stroke-width=".8"/>`;
const FRAME = `<path d="M0 0H${FW}V${FH}H0ZM${M} ${M}V${FH - M}H${FW - M}V${M}Z" fill="${C.panna}" fill-rule="evenodd"/>`
  + span(37, (i) => { const x = 26 + i * 16, f = i % 2 ? C.cotto : C.salvia; return lozenge(x, M / 2, f) + lozenge(x, FH - M / 2, f); })
  + span(13, (i) => { const y = 21 + i * 16, f = i % 2 ? C.cotto : C.salvia; return lozenge(M / 2, y, f) + lozenge(FW - M / 2, y, f); })
  + L(`M.8 .8H${FW - 0.8}V${FH - 0.8}H.8ZM${M} ${M}H${FW - M}V${FH - M}H${M}Z`, 1.6);

let uid = 0;
/** Widok regionu z daniem na tarasie; do wstawienia w kartę dania. */
export function vedutaHtml(d: Dish & { region?: string }): string {
  const sc = sceneOf(d.region), id = `ved${uid++}`;
  const [left, right] = PROPS[d.category] ?? [fiasco, wine];
  const url = dolceDish(d.id), icon = url ? '' : dolceIcon(iconFor(d)) ?? '';
  const plate = url ? `<image href="${url}" x="238" y="28" width="124" height="124"/>` : `<svg x="238" y="28" width="124" height="124" viewBox="0 0 64 64">${icon}</svg>`;
  const name = d.region ? regionName(d.region) : 'Italy';
  return `<figure class="veduta">
    <svg viewBox="0 0 ${FW} ${FH}" role="img" aria-label="${d.name.it.replace(/"/g, '&quot;')} on a marble terrace. ${sc.caption}." stroke-linecap="round" stroke-linejoin="round">
      <clipPath id="${id}"><rect width="${BW}" height="${BH}"/></clipPath>
      <g transform="translate(${M} ${M})" clip-path="url(#${id})">
        <rect width="${BW}" height="${BH}" fill="${sc.sky}"/>
        ${cloud(236, 26, 0.7)}${cloud(382, 20, 0.6)}${at(546, 26, gulls)}
        ${sc.art}
        <circle cx="300" cy="86" r="62" fill="${PAPER}" stroke="${INK}" stroke-width="1.4"/><circle cx="300" cy="86" r="57" fill="${C.burro}" fill-opacity=".55" stroke="${INK}" stroke-width=".8"/>
        ${terrace}${at(38, 160, lemonPot, 0.92)}${at(562, 160, lemonPot, 0.92)}${at(222, 160, left)}${at(378, 160, right)}
        ${plate}
      </g>${FRAME}
    </svg>
    <figcaption><b>${name}</b><span>${sc.caption}</span></figcaption>
  </figure>`;
}

/** Klocki rysunku dla większych widoków (src/explainers/areas/veduta.ts). */
export const kit = { C, P, L, D, at, arch, box, span, house, stacked, castle, dome, campanile, lighthouse, pine, palm, cypress, olive, sail, cloud, gulls, INK, PAPER };
