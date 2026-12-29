// „Il tuo gusto”: reguły testu smaku (lekka część, ładowana razem z mapą). Sam ekran jest w ./index.ts.
// Sześć wyborów po trzy dania daje profil na czterech smakach (0–5); profile dań to szacunki z data/regions (pole taste).
import { dishes, dishesByRegion, regionsMeta, type DishEntry } from '../data';

export const TASTES = ['salty', 'sour', 'bitter', 'sweet'] as const;
export type TasteKey = (typeof TASTES)[number];
export type Profile = Record<TasteKey, number>;

export const QUESTIONS: { it: string; en: string; options: [string, string, string] }[] = [
  { it: 'La mattina', en: 'It is morning in Italy. What do you reach for?', options: ['cannolo', 'focaccia-genovese', 'granita-siciliana'] },
  { it: "Dall'orto", en: 'One thing from the garden. Which one?', options: ['radicchio-di-treviso', 'pomodoro-san-marzano', 'caponata'] },
  { it: 'La pasta', en: 'Sunday lunch. Which plate is yours?', options: ['cacio-e-pepe', 'orecchiette-cime-di-rapa', 'pasta-alla-norma'] },
  { it: 'Prima di cena', en: 'A few bites before dinner?', options: ['bottarga-di-cabras', 'sarde-in-saor', 'fave-e-cicorie'] },
  { it: 'Con il caffè', en: 'Something small with your coffee?', options: ['cassata', 'tiramisu', 'liquirizia-di-calabria'] },
  { it: 'Nella valigia', en: 'Only one fits in your suitcase. Which one goes home with you?', options: ['aceto-balsamico-tradizionale', 'pecorino-romano', 'bergamotto'] },
];

const byId = new Map(dishes.map((d) => [d.id, d]));
const T = (id: string, k: TasteKey) => byId.get(id)?.taste?.[k] ?? 0;
export const optionDish = (id: string) => byId.get(id);

const KEY = 'flavours-of-italy:gusto:v1';
export const isCode = (v: unknown): v is string => typeof v === 'string' && /^[012]{6}$/.test(v);
let mem: string | null = null;
export function savedCode(): string | null {
  try { const v = localStorage.getItem(KEY); return isCode(v) ? v : mem; } catch { return mem; }
}
const listeners = new Set<() => void>();
export const onGustoChange = (f: () => void) => { listeners.add(f); };
export function saveCode(code: string) {
  mem = code;
  try { localStorage.setItem(KEY, code); } catch { /* bez pamięci przeglądarki zostaje do odświeżenia */ }
  listeners.forEach((f) => f());
}

/** Suma wybranych dań, przeskalowana do 0–5 między najmniejszą a największą możliwą sumą na tym smaku. */
export function profileOf(code: string): Profile {
  const out = {} as Profile;
  for (const k of TASTES) {
    let sum = 0, lo = 0, hi = 0;
    QUESTIONS.forEach((q, i) => {
      const v = q.options.map((id) => T(id, k));
      sum += v[+code[i]]; lo += Math.min(...v); hi += Math.max(...v);
    });
    out[k] = hi > lo ? ((sum - lo) / (hi - lo)) * 5 : 0;
  }
  return out;
}

const rated = dishes.filter((d) => d.taste);
const stat = Object.fromEntries(TASTES.map((k) => {
  const v = rated.map((d) => d.taste![k]), m = v.reduce((a, b) => a + b, 0) / v.length;
  return [k, { m, s: Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / v.length) || 1 }];
})) as Record<TasteKey, { m: number; s: number }>;

/** Zgodność kierunku profilu z daniem na tle średniej kuchni, z małą karą za odległość. */
function score(p: Profile, d: DishEntry) {
  let dot = 0, a = 0, b = 0, dist = 0;
  for (const k of TASTES) {
    const u = (p[k] - 2) / 1.4, z = (d.taste![k] - stat[k].m) / stat[k].s;
    dot += u * z; a += u * u; b += z * z; dist += (p[k] - d.taste![k]) ** 2;
  }
  return dot / (Math.sqrt(a * b) || 1) - 0.05 * Math.sqrt(dist);
}

/** Pięć dań spoza testu: każde z innego regionu, najwyżej dwa z jednej kategorii. */
export function matches(p: Profile, n = 5): DishEntry[] {
  const asked = new Set(QUESTIONS.flatMap((q) => q.options)), regions = new Set<string>(), cats = new Map<string, number>();
  const out: DishEntry[] = [];
  for (const { d } of rated.map((d) => ({ d, s: score(p, d) })).sort((x, y) => y.s - x.s)) {
    if (asked.has(d.id) || regions.has(d.region) || (cats.get(d.category) ?? 0) >= 2) continue;
    out.push(d); regions.add(d.region); cats.set(d.category, (cats.get(d.category) ?? 0) + 1);
    if (out.length === n) break;
  }
  return out;
}

/** Regiony od najbliższego: średnia trzech najlepiej pasujących dań. */
export function rankRegions(p: Profile): string[] {
  const s = (code: string) => {
    const v = dishesByRegion(code).filter((d) => d.taste).map((d) => score(p, d)).sort((a, b) => b - a).slice(0, 3);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : -9;
  };
  return [...regionsMeta.keys()].map((c) => ({ c, s: s(c) })).sort((a, b) => b.s - a.s).map((x) => x.c);
}

let cache: { code: string; rank: string[] } | null = null;
/** Kolejność regionów dla zapisanego wyniku (warstwa „Your taste” na mapie); null przed testem. */
export function savedRank(): string[] | null {
  const code = savedCode();
  if (!code) return null;
  if (cache?.code !== code) cache = { code, rank: rankRegions(profileOf(code)) };
  return cache.rank;
}

/** Nazwa profilu: miejsce od najmocniejszego smaku, dopisek od drugiego. */
export const TYPES: Record<TasteKey, { it: string; en: string; text: string; side: string; note: string }> = {
  salty: { it: 'La Salina', en: 'The Salt Pan', side: 'a salty edge', text: 'You go for aged cheese, cured fish and anything that makes you want one more bite.',
    note: 'Salt does more than taste salty: a little of it also softens bitterness.' },
  sour: { it: "L'Agrumeto", en: 'The Citrus Grove', side: 'a fresh, sour edge', text: 'You like food that wakes you up: citrus, vinegar, tomato, a squeeze of lemon at the end.',
    note: 'Sour food makes your mouth water, which is why a rich dish feels lighter with lemon or vinegar.' },
  bitter: { it: "L'Erboristeria", en: 'The Herb Shop', side: 'a bitter edge', text: 'Wild greens, dark roots, a proper amaro after dinner. You enjoy what others leave on the plate.',
    note: 'People differ a lot in how strongly they taste some bitter foods, and part of that is genetic.' },
  sweet: { it: 'La Pasticceria', en: 'The Pastry Shop', side: 'a sweet side', text: 'Ricotta, almonds, ripe fruit, onions cooked slowly. You read the dessert menu first.',
    note: 'Sweetness softens sour and bitter tastes. That is the idea behind agrodolce, sweet and sour together.' },
};
export const order = (p: Profile) => [...TASTES].sort((a, b) => p[b] - p[a]);
export const LABEL: Record<TasteKey, string> = { salty: 'Salty', sour: 'Sour', bitter: 'Bitter', sweet: 'Sweet' };

export const gustoHref = () => '#explainer/gusto';
/** Podpis linku: nazwa profilu po teście, zaproszenie przed nim. */
export const gustoName = () => { const c = savedCode(); return c ? TYPES[order(profileOf(c))[0]].it : ''; };
