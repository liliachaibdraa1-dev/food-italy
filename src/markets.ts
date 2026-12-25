// Targi i hale (data/markets/NN-region.json): dla każdej miejscowości z mapy do pięciu targów, najpierw jej własne,
// potem najbliższe, z odległością w linii prostej. Źródła: OpenStreetMap, biura turystyczne, Slow Food.
import type { Market, MarketsFile } from './schema';
import { REGION_CAPITALS } from './region-capitals';

const files = import.meta.glob<MarketsFile>('../data/markets/*.json', { eager: true, import: 'default' });
const byRegion = new Map(Object.values(files).map((f) => [f.region, f]));

/** Miejscowość z danych o targach; miejsce w samej stolicy (np. Ballarò) to stolica. */
export function townAt(code: string, town: string): { name: string; at: [number, number] } {
  const own = byRegion.get(code)?.towns[town], cap = REGION_CAPITALS[code];
  return own ? { name: town, at: own.at } : { name: cap.name, at: cap.coords as [number, number] };
}
export function marketsFor(code: string, town: string): { market: Market; km: number }[] {
  const f = byRegion.get(code);
  return (f?.towns[townAt(code, town).name]?.markets ?? []).flatMap(({ id, km }) => {
    const market = f!.markets.find((m) => m.id === id);
    return market ? [{ market, km }] : [];
  });
}
