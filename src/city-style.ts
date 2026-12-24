// Podpis miasta (motyw „Dolce Vita”): lekka odmiana wspólnego stylu dla każdego regionu i miasta. Region daje światło, góry, drzewa,
// architekturę lokalu, barwy majoliki, strojów i tytułów; samo miasto (skrót z nazwy) wybiera porę dnia i drobne różnice.
// Rysunki pytają o city(); kto zna region, woła inCity() przy rysowaniu sceny albo signVigs() dla winiet mapy.
import { DOLCE } from './theme';

export type Pillar = 'fluted' | 'rustic' | 'stripe' | 'timber' | 'tile' | 'twist' | 'slim' | 'brick';
export type Arches = 'none' | 'round' | 'gothic' | 'moor' | 'brace';
export type Frieze = 'dentil' | 'lozenge' | 'zigzag' | 'wave' | 'rosette';
export type TreeKind = 'cypress' | 'fir' | 'pine' | 'palm' | 'olive' | 'poplar';
export type Relief = 'alps' | 'peaks' | 'hills' | 'plain' | 'volcano';
export interface CityStyle {
  /** tytuły w panelu i na karcie (ciemny ton, czytelny na kości słoniowej) */
  accent: string;
  /** niebo: góra, środek, horyzont */
  sky: [string, string, string];
  relief: Relief; trees: TreeKind; sea?: boolean;
  pillar: Pillar; arches: Arches; frieze: Frieze;
  /** kamień fasady i ściana sali */
  stone: string; room: string;
  /** majolika: ornament i obwódka */
  glaze: [string, string];
  /** ton strojów */
  cloth: string;
}
const S = (accent: string, sky: CityStyle['sky'], relief: Relief, trees: TreeKind, sea: boolean, pillar: Pillar, arches: Arches, frieze: Frieze, stone: string, room: string, glaze: [string, string], cloth: string): CityStyle =>
  ({ accent, sky, relief, trees, sea, pillar, arches, frieze, stone, room, glaze, cloth });
const BASE = S('#6b1a22', ['#2f5f94', '#9fc0c8', '#f4e6c0'], 'hills', 'cypress', false, 'fluted', 'none', 'dentil', '#efe0c0', '#6b4530', ['#2f5f94', '#c99a45'], '#8f2f2a');
const STYLES: Record<string, CityStyle> = {
  '01': S('#5b2b20', ['#47749a', '#b9cccf', '#f0dfc0'], 'alps', 'poplar', false, 'brick', 'round', 'dentil', '#e6d3b4', '#5a3428', ['#7a4a2a', '#c99a45'], '#6b3a2a'), // Torino: cegła, podcienia, czekolada
  '02': S('#34505a', ['#4a7fae', '#c4dbe2', '#eef0dc'], 'alps', 'fir', false, 'timber', 'brace', 'zigzag', '#dcd2c0', '#5e4632', ['#4a6a6e', '#a8b0a4'], '#4a6a7a'), // Aosta: drewno i kamień
  '03': S('#84430f', ['#5a80a0', '#c3cdca', '#f2dfba'], 'alps', 'poplar', false, 'slim', 'gothic', 'rosette', '#f0e6da', '#6a432e', ['#c98a1e', '#b85a2a'], '#b8782a'), // Milano: marmur katedry, szafran
  '04': S('#2f5a45', ['#4a86b0', '#c8dfe2', '#f4ecd2'], 'alps', 'fir', false, 'timber', 'brace', 'lozenge', '#ece0c8', '#6a4a30', ['#3f7a55', '#a8322a'], '#3f6a4a'), // Trento: malowane drewno
  '05': S('#1f5560', ['#4a8a9c', '#b9d2cc', '#f7dfc4'], 'plain', 'cypress', true, 'slim', 'gothic', 'wave', '#f3e2d2', '#6e3f36', ['#1f7a80', '#c99a45'], '#a8483a'), // Venezia: ostrołuki, laguna
  '06': S('#2c4a6b', ['#4a789c', '#bcd0d6', '#efe6cc'], 'peaks', 'fir', true, 'fluted', 'none', 'wave', '#eee6d6', '#5c4434', ['#3a5a8a', '#9aa8a8'], '#4a5a80'), // Trieste: klasycyzm i wiatr od morza
  '07': S('#1f5f50', ['#3f88b0', '#b8d8d4', '#f8e2bc'], 'hills', 'pine', true, 'stripe', 'round', 'dentil', '#f0e4d2', '#5f4536', ['#2f7a5a', '#7a8a8a'], '#3f7a5a'), // Genova: pasy czarne i białe
  '08': S('#96401f', ['#6a8aa0', '#d2cdb8', '#f7d6a2'], 'plain', 'poplar', false, 'brick', 'round', 'dentil', '#e9c9a0', '#6e3f2a', ['#a8482a', '#c99a45'], '#a8542e'), // Bologna: ceglane portyki
  '09': S('#74301c', ['#3b6c98', '#c3cfc0', '#f3cfa0'], 'hills', 'cypress', false, 'rustic', 'round', 'rosette', '#dcc194', '#6b4530', ['#8f2f2a', '#c99a45'], '#96301f'), // Firenze: boniowany kamień
  '10': S('#4f5a24', ['#5a86a4', '#c8d2bc', '#f2dcb0'], 'hills', 'olive', false, 'slim', 'gothic', 'lozenge', '#ecd3c0', '#64482f', ['#c98a1e', '#2f6a8a'], '#6f7a34'), // Perugia: majolika z Deruty
  '11': S('#28527f', ['#4a86b4', '#c0d8da', '#f6e4c4'], 'hills', 'cypress', true, 'fluted', 'round', 'rosette', '#f0ddc2', '#6a4632', ['#28527f', '#d08a2a'], '#3f6a94'), // Ancona: loggie z Urbino
  '12': S('#6b1a22', ['#2f5f94', '#a9c2c4', '#f6dcae'], 'hills', 'pine', false, 'fluted', 'none', 'dentil', '#f1e4cc', '#6b4530', ['#2f5f94', '#c99a45'], '#8f2f2a'), // Roma: porządek klasyczny
  '13': S('#5a3a60', ['#4a70a0', '#bcc8d4', '#f0dcc4'], 'peaks', 'fir', false, 'rustic', 'gothic', 'zigzag', '#e6d8c2', '#5c4232', ['#6a4a7a', '#c99a45'], '#7a4a74'), // L'Aquila: góry i szafran
  '14': S('#4c4a24', ['#6088a4', '#cbd2c0', '#f2ddb4'], 'hills', 'olive', false, 'rustic', 'none', 'zigzag', '#e4d3b2', '#644a32', ['#7a7a34', '#a8542e'], '#7a7040'), // Campobasso: kamień i pasterze
  '15': S('#1f5a7a', ['#2f80b4', '#a8d4da', '#fbe0ae'], 'volcano', 'pine', true, 'tile', 'round', 'lozenge', '#f4e2b8', '#6e4432', ['#1f6a9a', '#e0b02a'], '#2f6a94'), // Napoli: majolika z Santa Chiara
  '16': S('#7a5210', ['#3f90bc', '#c0dfdc', '#fdf0cc'], 'plain', 'olive', true, 'twist', 'round', 'rosette', '#f8ecd2', '#6e5034', ['#2f7a8a', '#d0a040'], '#a8803a'), // Bari i Lecce: barok w jasnym kamieniu
  '17': S('#6a4630', ['#5a84a8', '#d0ccb4', '#f6d29c'], 'hills', 'olive', false, 'rustic', 'round', 'zigzag', '#ead2a2', '#5e4028', ['#8a5a34', '#5a7a5a'], '#8a6040'), // Matera: sassi
  '18': S('#8a2416', ['#3a80b0', '#b8d6d4', '#fad8a4'], 'peaks', 'pine', true, 'fluted', 'moor', 'zigzag', '#f0d8b4', '#6b3f2c', ['#b8321f', '#4a7a4a'], '#a83a20'), // Catanzaro: papryczka i jedwab
  '19': S('#16606a', ['#2f86b8', '#b0dada', '#ffdca0'], 'volcano', 'palm', true, 'twist', 'moor', 'lozenge', '#f3d8a6', '#70442e', ['#1f7a5a', '#e0a02a'], '#1f7078'), // Palermo: łuki arabsko-normańskie
  '20': S('#7a1f3a', ['#3a8cb4', '#b4dcd8', '#f8e6c6'], 'hills', 'olive', true, 'rustic', 'round', 'zigzag', '#ecd9b8', '#664632', ['#96203a', '#2f4a5a'], '#8a2440'), // Cagliari: haft i tkaniny
};
export const styleOf = (code: string) => STYLES[code] ?? BASE;
/** Stała liczba z nazwy miasta. */
export const seedOf = (s: string) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };

let now: { style: CityStyle; seed: number } = { style: BASE, seed: 0 };
/** Podpis miasta, które właśnie się rysuje; poza inCity() styl wspólny. */
export const city = () => now;
/** Rysuje `draw` w podpisie miasta `place` z regionu `code`. */
export function inCity<X>(code: string, place: string, draw: () => X): X {
  const was = now;
  now = { style: styleOf(code), seed: seedOf(place) };
  try { return draw(); } finally { now = was; }
}
const signed = new Map<string, { code: string; place: string }>();
/** Zapamiętuje, z którego miasta jest winieta (ten sam rysunek SVG trafia potem na mapę, do panelu i do książki miasta). */
export function signVigs(code: string, ...sets: (Record<string, string> | undefined)[]) {
  if (DOLCE) for (const set of sets) for (const [place, vig] of Object.entries(set ?? {})) if (!signed.has(vig)) signed.set(vig, { code, place });
}
export const signedVig = <X>(vig: string, draw: () => X): X => { const s = signed.get(vig); return s ? inCity(s.code, s.place, draw) : draw(); };

/** Pas ornamentu regionu, kafelek 24 × 12: te same wzory co na gzymsach i talerzach. */
const FRIEZE: Record<Frieze, (a: string, b: string) => string> = {
  dentil: (a, b) => `<path d="M0 2H24M0 10H24" stroke="${b}"/><path d="M2 4h5v4H2zM10 4h5v4h-5zM18 4h5v4h-5z" fill="${a}"/>`,
  lozenge: (a, b) => `<path d="M12 1L22 6 12 11 2 6z" fill="none" stroke="${a}" stroke-width="1.200"/><path d="M12 4l4 2-4 2-4-2z" fill="${b}"/><path d="M0 4l2 2-2 2zM24 4l-2 2 2 2z" fill="${a}"/>`,
  zigzag: (a, b) => `<path d="M0 9L6 3l6 6 6-6 6 6" fill="none" stroke="${a}" stroke-width="1.500"/><path d="M6 7l1.500 1.500L6 10l-1.500-1.500zM18 7l1.500 1.500L18 10l-1.500-1.500z" fill="${b}"/>`,
  wave: (a, b) => `<path d="M0 8c4 0 4-5 8-5 3 0 4 4 1 4M12 8c4 0 4-5 8-5 3 0 4 4 1 4" fill="none" stroke="${a}" stroke-width="1.300" stroke-linecap="round"/><path d="M0 10.500H24" stroke="${b}"/>`,
  rosette: (a, b) => `<g fill="${a}"><ellipse cx="12" cy="3.500" rx="1.500" ry="2.400"/><ellipse cx="12" cy="8.500" rx="1.500" ry="2.400"/><ellipse cx="9.500" cy="6" rx="2.400" ry="1.500"/><ellipse cx="14.500" cy="6" rx="2.400" ry="1.500"/></g><circle cx="12" cy="6" r="1.300" fill="${b}"/><path d="M0 6q3-4 6 0-3 4-6 0M24 6q-3-4-6 0 3 4 6 0" fill="none" stroke="${b}"/>`,
};
export const friezeArt = (s: CityStyle) => FRIEZE[s.frieze](...s.glaze);
/** Tytuły i pasek ornamentu w kolorach regionu na panelu, karcie albo planszy; bez `code` wraca styl wspólny. */
export function dress(el: HTMLElement, code?: string) {
  if (!DOLCE) return;
  const s = code ? STYLES[code] : undefined;
  el.classList.toggle('city-dress', !!s);
  if (!s) { el.style.removeProperty('--accent'); el.style.removeProperty('--frieze'); return; }
  el.style.setProperty('--accent', s.accent);
  el.style.setProperty('--frieze', `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="12">${friezeArt(s)}</svg>`)}")`);
}
