// Losange czterech smaków (SVG) i karta do relacji na Instagramie (płótno 1080 × 1920).
import { LABEL, TASTES, TYPES, order, type Profile } from './profile';

/** Nazwa na karcie do udostępnienia, np. '@flavoursofitaly'. Pusta: na karcie jest tylko nazwa strony. */
export const INSTAGRAM = '';

const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const; // TASTES zgodnie z ruchem wskazówek: góra, prawo, dół, lewo
const pts = (p: Profile, r: number) => TASTES.map((k, i) => { const v = (0.12 + (p[k] / 5) * 0.88) * r; return [DIR[i][0] * v, DIR[i][1] * v]; });

export function diamondSvg(p: Profile) {
  const R = 100, sq = (f: number) => `M0 ${-R * f}L${R * f} 0L0 ${R * f}L${-R * f} 0Z`;
  const at = [[0, -114, 'middle'], [110, 5, 'start'], [0, 127, 'middle'], [-110, 5, 'end']] as const;
  return `<svg class="gu-diamond" viewBox="-170 -134 340 270" role="img" aria-label="Your taste profile: ${TASTES.map((k) => `${LABEL[k].toLowerCase()} ${Math.round(p[k])} of 5`).join(', ')}">
    ${[1, 0.8, 0.6, 0.4, 0.2].map((f, i) => `<path d="${sq(f)}" class="gu-grid${i ? '' : ' out'}"/>`).join('')}<path d="M0 ${-R}V${R}M${-R} 0H${R}" class="gu-grid"/>
    <g class="gu-shape"><path d="M${pts(p, R).map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L')}Z"/>${pts(p, R).map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4"/>`).join('')}</g>
    ${TASTES.map((k, i) => `<text x="${at[i][0]}" y="${at[i][1]}" text-anchor="${at[i][2]}">${LABEL[k]}</text>`).join('')}</svg>`;
}

const load = (src: string) => new Promise<HTMLImageElement | null>((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

export async function storyCard(p: Profile, list: { name: string; region: string; img?: string }[], region: string): Promise<Blob> {
  const W = 1080, H = 1920, c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  const serif = "'Bodoni Moda', Didot, 'Bodoni 72', Georgia, serif", caps = "Jost, Futura, sans-serif", ui = "'Libre Franklin', system-ui, sans-serif";
  try { await Promise.all([`400 90px ${serif}`, `italic 400 40px ${serif}`, `500 28px ${caps}`, `400 28px ${ui}`].map((f) => document.fonts.load(f, 'Agàè'))); } catch { /* zostaje font zastępczy */ }
  const imgs = await Promise.all(list.map((d) => (d.img ? load(d.img) : null)));
  const [a, b] = order(p), INK = '#2b1712', ACC = '#6b1a22', GOLD = '#b4893c', PAPER = '#fbf5e8';
  const text = (s: string, x: number, y: number, font: string, fill: string, space = '0px') => {
    g.font = font; g.fillStyle = fill; g.textAlign = 'center'; (g as { letterSpacing?: string }).letterSpacing = space; g.fillText(s, x, y); (g as { letterSpacing?: string }).letterSpacing = '0px';
  };
  const wrap = (s: string, x: number, y: number, max: number, lh: number, font: string, fill: string) => {
    g.font = font; const lines: string[] = [''];
    for (const w of s.split(' ')) { const t = `${lines[lines.length - 1]} ${w}`.trim(); if (g.measureText(t).width > max && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t; }
    lines.forEach((l, i) => text(l, x, y + i * lh, font, fill)); return lines.length;
  };
  g.fillStyle = PAPER; g.fillRect(0, 0, W, H);
  g.strokeStyle = GOLD; g.lineWidth = 3; g.strokeRect(44, 44, W - 88, H - 88); g.lineWidth = 1; g.strokeRect(58, 58, W - 116, H - 116);
  // Instagram zasłania górę i dół relacji, więc treść stoi między 250 a 1670
  text('MY ITALIAN TASTE', W / 2, 290, `500 30px ${caps}`, '#665345', '7px');
  text(TYPES[a].it, W / 2, 412, `400 112px ${serif}`, ACC);
  text(`${TYPES[a].en}, with ${TYPES[b].side}`, W / 2, 478, `italic 400 38px ${serif}`, INK);
  const cx = W / 2, cy = 800, R = 220;
  const poly = (q: number[][]) => { g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(cx + x, cy + y) : g.moveTo(cx + x, cy + y))); g.closePath(); };
  for (const f of [1, 0.8, 0.6, 0.4, 0.2]) { poly(DIR.map(([x, y]) => [x * R * f, y * R * f])); g.strokeStyle = f === 1 ? GOLD : '#d9c69c'; g.lineWidth = f === 1 ? 3 : 1.5; g.stroke(); }
  g.beginPath(); g.moveTo(cx, cy - R); g.lineTo(cx, cy + R); g.moveTo(cx - R, cy); g.lineTo(cx + R, cy); g.stroke();
  poly(pts(p, R)); g.fillStyle = '#6b1a2255'; g.fill(); g.strokeStyle = ACC; g.lineWidth = 5; g.stroke();
  for (const [x, y] of pts(p, R)) { g.beginPath(); g.arc(cx + x, cy + y, 8, 0, 7); g.fillStyle = ACC; g.fill(); }
  const f = `400 36px ${serif}`;
  text(LABEL.salty, cx, cy - R - 24, f, INK); text(LABEL.bitter, cx, cy + R + 52, f, INK); text(LABEL.sour, cx + R + 62, cy + 12, f, INK); text(LABEL.sweet, cx - R - 68, cy + 12, f, INK);
  text(`My region: ${region}`, W / 2, 1178, `400 54px ${serif}`, ACC);
  const S = 220, gap = 62, x0 = (W - 3 * S - 2 * gap) / 2, y0 = 1250;
  list.slice(0, 3).forEach((d, i) => {
    const x = x0 + i * (S + gap), im = imgs[i];
    g.fillStyle = '#7c5620'; g.fillRect(x - 12, y0 - 12, S + 24, S + 24); g.fillStyle = '#c99a45'; g.fillRect(x - 10, y0 - 10, S + 20, S + 20); g.fillStyle = '#7c5620'; g.fillRect(x - 2, y0 - 2, S + 4, S + 4);
    g.fillStyle = '#f1e6d0'; g.fillRect(x, y0, S, S);
    if (im) { const k = S / Math.min(im.width || 1, im.height || 1), w = im.width * k, h = im.height * k; g.save(); g.beginPath(); g.rect(x, y0, S, S); g.clip(); g.drawImage(im, x + (S - w) / 2, y0 + (S - h) / 2, w, h); g.restore(); }
    wrap(d.name, x + S / 2, y0 + S + 60, S + 44, 38, `400 33px ${serif}`, INK);
  });
  text('FLAVOURS OF ITALY', W / 2, 1680, `500 34px ${caps}`, INK, '9px');
  const local = /^(localhost|127\.|\[)/.test(location.hostname);
  const foot = [INSTAGRAM, local ? '' : (location.host + location.pathname).replace(/\/$/, '')].filter(Boolean).join('  ·  ');
  text(foot || 'What is yours?', W / 2, 1730, `400 27px ${ui}`, '#665345');
  return new Promise((ok, no) => c.toBlob((x) => (x ? ok(x) : no(new Error('canvas'))), 'image/png'));
}
