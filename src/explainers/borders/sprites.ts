// Pikselowe ikonki 8-bit (12×12, Vespa 16×14). Litera = kolor z PAL, kropka = przezroczyste.
import { DOLCE } from '../../theme';
export const PAL: Record<string, string> = { k: '#2a1c12', w: '#fbf4e4', y: '#f6d769', Y: '#d9a514', b: '#2f6f86', g: '#7d8f2a', G: '#5b7a1e', O: '#d9822b', o: '#f2b25c',
  m: '#8f5d28', p: '#f1e2d2', r: '#c97b84', B: '#3d8fb0', R: '#b8321f', s: '#c58a4a', S: '#9c5a2c', P: '#b3437a', c: '#2f7ca3', t: '#2f6b58' };
export const SPR: Record<string, string[]> = {
  butter: ['............','............','....kkkkkkk.','...kyyyyyyk.','..kyyyyyyykk','.kkkkkkkkkYk','.kwwwwwwwkYk','.kwbbwbbwkYk','.kwwwwwwwkk.','.kkkkkkkkk..','............','............'],
  oil:    ['.....kk.....','.....kk.....','....kGGk....','....kggk....','...kggggk...','..kggggggk..','..kgwwwwgk..','..kgwOOwgk..','..kgwwwwgk..','..kggggggk..','..kggggggk..','...kkkkkk...'],
  lard:   ['............','...kkkkkk...','..kmmmmmmk..','..kkkkkkkk..','..kppppppk..','..kpwwwwpk..','..kpwrrwpk..','..kpwwwwpk..','..kppppppk..','..kppppppk..','...kkkkkk...','............'],
  rice:   ['............','............','....w.w.w...','...wwwwwww..','..wwwwwwwww.','.kkkkkkkkkkk','.kBBBBBBBBBk','..kBBBBBBBk.','...kBBBBBk..','....kkkkk...','............','............'],
  polenta:['............','............','...kkkkkk...','..kYYYYYYk..','.kYyyyyyyYk.','.kYyyyyyyYk.','.kkYYYYYYkk.','kmmkkkkkkmmk','kmmmmmmmmmmk','.kkkkkkkkkk.','............','............'],
  pasta:  ['............','............','..kkkkkkkk..','.kyYyYyYyYk.','kyYyYyYyYyYk','kYyYyYyYyYyk','kyYyYyYyYyYk','.kYyYyYyYyk.','..kkkkkkkk..','............','............','............'],
  egg:    ['....kkkk....','...kwwwwk...','..kwwwwwwk..','..kwwwwwwk..','.kwwyyyywwk.','.kwyYYYYywk.','.kwyYYYYywk.','.kwwyyyywwk.','..kwwwwwwk..','...kkkkkk...','............','............'],
  flour:  ['............','.....kk.....','....kwwk....','...kwwwwk...','..kwwwwwwk..','..kwwwwwwk..','.kwwwwwwwwk.','.kkkkkkkkkk.','.kbbbbbbbbk.','.kkkkkkkkkk.','............','............'],
  semola: ['.....k......','....kYk.k...','...kYk.kYk..','...kYkkYk...','....kYYk....','...kYkkYk...','....kYYk....','.....kk.....','.....k......','.....k......','............','............'],
  ball:   ['............','....kkkk....','..kkOOOOkk..','.kOOoOOOOOk.','.kOoOOOOOOk.','kOOOOOOOOOOk','kOOOOOOOOOOk','.kOOOOOOOOk.','.kOOOOOOOOk.','..kkOOOOkk..','....kkkk....','............'],
  cone:   ['.....kk.....','....kOOk....','....kOOk....','...kOoOOk...','...kOOOOk...','..kOoOOOOk..','..kOOOOOOk..','.kOOOOOOOOk.','.kOOOOOOOOk.','.kOOOOOOOOk.','..kkkkkkkk..','............'],
  fried:  ['............','............','...kkkkkk...','..kooooook..','.kOoOOOoOOk.','kOOOOoOOOOOk','.kOOOOOOoOk.','..kOOOOOOk..','...kkkkkk...','............','............','............'],
  q:      ['............','....kkkk....','...kwwwwk...','..kwwkkwwk..','..kkk.kwwk..','.....kwwk...','....kwwk....','....kwwk....','....kkkk....','....kwwk....','....kkkk....','............'],
  vespa:  ['................','...........kk...','............k...','............k...','....kkkk....k...','...kRRRRk..kRk..','...kkkkkkkkRRk..','..kRRRRRRRRRRk..','.kRRRRRRRRRRRk..','.kkkkRRRRRkkkk..','kwwwk.kkk.kwwwk.','kwkwk.....kwkwk.','kwwwk.....kwwwk.','.kkk.......kkk..']
};

// Motyw „Dolce Vita”: te same znaki kreską tuszem i spłowiałym pastelem (jak src/dolce-dishes.ts), pole 64 × 64 (Vespa 64 × 56).
const K = '#1a1a1a', PAP = '#fffdf8';
const p = (d: string, f = PAP, w = 2) => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`;
const l = (d: string, w = 1.4) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}"/>`;
const INKED: Record<string, string> = {
  butter: p('M8 30L22 18H56V38L42 50H8Z', '#e6c77f') + p('M8 30H42V50H8Z', '#f1e4ca') + l('M42 30L56 18M14 37H36M14 43H30'),
  oil: p('M27 6H37V16C37 22 46 24 46 34V58H18V34C18 24 27 22 27 16Z', '#a3ad80') + p('M26 4H38V10H26Z', '#c99f50') + p('M18 36H46V50H18Z') + l('M26 45Q32 36 39 40M31 41q-3-2-4-4'),
  lard: p('M14 20H50V52Q50 58 44 58H20Q14 58 14 52Z', '#f1e4ca') + p('M12 14H52V21H12Z', '#bb6a50') + p('M20 30H44V46H20Z') + l('M26 38h12'),
  rice: p('M12 32C14 20 24 14 32 14S50 20 52 32Z') + p('M6 32H58C57 46 46 54 32 54S7 46 6 32Z', '#93b1bf') + l('M24 25l4-2M34 21l4 2M40 28l3-3M20 30l3-2M31 29l4-1'),
  polenta: p('M12 40C12 24 22 18 32 18S52 24 52 40Z', '#e6c77f') + p('M4 40H60L56 48H8Z', '#c99f50') + l('M24 27q4-4 9-3M20 34q3-3 6-3'),
  pasta: p('M8 34L38 12L46 22L16 46Z', '#e6c77f') + p('M38 12Q46 12 46 22Q38 22 38 12Z') + p('M20 52L46 30L54 40L28 60Z', '#e6c77f') + p('M46 30Q54 30 54 40Q46 40 46 30Z') + l('M14 37l22-16M26 55l20-17'),
  egg: p('M32 6C44 6 54 26 54 38S44 58 32 58S10 50 10 38S20 6 32 6Z') + p('M20 38a12 12 0 1 0 24 0a12 12 0 1 0-24 0Z', '#e6c77f') + l('M27 36q1-5 6-5'),
  flour: p('M20 16C10 28 8 58 14 58H50C56 58 54 28 44 16Z', '#f1e4ca') + p('M18 8Q32 14 46 8L43 17H21Z') + p('M22 32H42V48H22Z') + l('M32 35v10M32 38l-4-2M32 38l4-2M32 42l-4-2M32 42l4-2'),
  semola: l('M32 60V22', 2) + [0, 1, 2].map((i) => p(`M32 ${46 - i * 12}C22 ${44 - i * 12} 20 ${36 - i * 12} 22 ${32 - i * 12}C30 ${34 - i * 12} 33 ${40 - i * 12} 32 ${46 - i * 12}ZM32 ${46 - i * 12}C42 ${44 - i * 12} 44 ${36 - i * 12} 42 ${32 - i * 12}C34 ${34 - i * 12} 31 ${40 - i * 12} 32 ${46 - i * 12}Z`, '#e6c77f', 1.6)).join('') + p('M32 16C27 12 28 6 32 2C36 6 37 12 32 16Z', '#e6c77f', 1.6),
  ball: p('M8 32a24 24 0 1 0 48 0a24 24 0 1 0-48 0Z', '#c99f50') + l('M20 22l2 2M34 16l2 1M44 28l2 2M24 38l2 2M38 42l2-2M30 28l1 2M18 32l1 1M46 38l1 1', 2),
  cone: p('M32 5C38 12 54 40 54 50C54 58 44 59 32 59S10 58 10 50C10 40 26 12 32 5Z', '#c99f50') + l('M30 20l2 2M24 34l2 2M38 32l2-1M32 44l2 1M20 48l2 1M44 48l1-2', 2),
  fried: p('M8 34C10 20 20 20 30 18S52 16 56 30S46 48 34 48S6 48 8 34Z', '#c99f50') + l('M20 28q5-5 12-3M36 38q6 0 10-5M18 38q3 3 7 3'),
  q: l('M20 22C20 6 46 6 46 22C46 33 32 32 32 44', 4) + `<circle cx="32" cy="55" r="3.4" fill="${K}"/>`,
  vespa: p('M7 46a7 7 0 1 0 14 0a7 7 0 1 0-14 0ZM44 46a7 7 0 1 0 14 0a7 7 0 1 0-14 0Z') + p('M4 40C4 28 12 24 24 24L30 38H40L46 14L51 13L52 32C58 33 61 37 61 41H45L42 46H24C22 38 8 36 4 40Z', '#bb6a50') + p('M10 23Q18 16 28 21V25H10Z', K, 1) + l('M44 13L54 9', 2.4) + l('M11 46a3 3 0 1 0 6 0a3 3 0 1 0-6 0M48 46a3 3 0 1 0 6 0a3 3 0 1 0-6 0', 1),
};

const cache: Record<string, string> = {};
/** Ikonka jako data URL (piksel = 4 px), rysowana raz. */
export function spriteHref(name: string): string {
  if (cache[name]) return cache[name];
  if (DOLCE) return (cache[name] = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 ${name === 'vespa' ? 56 : 64}" width="256" height="${name === 'vespa' ? 224 : 256}" stroke-linecap="round" stroke-linejoin="round">${INKED[name] ?? INKED.q}</svg>`)}`);
  const rows = SPR[name], s = 4, c = document.createElement('canvas');
  c.width = rows[0].length * s; c.height = rows.length * s;
  const x = c.getContext('2d')!;
  rows.forEach((row, j) => [...row].forEach((ch, i) => { if (PAL[ch]) { x.fillStyle = PAL[ch]; x.fillRect(i * s, j * s, s, s); } }));
  return (cache[name] = c.toDataURL());
}
/** <img> z ikonką; px = szerokość dla siatki 12 px. */
export function spriteImg(name: string, px = 24): string {
  const r = SPR[name];
  return `<img class="tb-px" alt="" src="${spriteHref(name)}" width="${(px * r[0].length) / 12}" height="${(px * r.length) / 12}">`;
}
