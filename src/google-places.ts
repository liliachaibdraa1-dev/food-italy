// Restauracje i targi z ocenami Google, na żywo: gotowa lista Google (Places UI Kit, <gmp-place-search>).
// Zwykłego Places API nie wolno w Europie pokazywać obok mapy, a książeczka stoi na mapie; UI Kit wolno przy każdej mapie.
// Lista nie sortuje po ocenie i nie zdradza ocen skryptowi, więc prosimy o lokale od 4,5 gwiazdki, a gdy ich brak, od 4.
// Klucz: VITE_GOOGLE_MAPS_KEY w pliku .env.local (poza gitem). Bez klucza albo przy błędzie zostaje lista wybrana ręcznie.
import { townAt } from './markets';

const KEY = ((import.meta.env.VITE_GOOGLE_MAPS_KEY as string | undefined) ?? '').trim();
export type GoogleKind = 'eat' | 'market';

interface SearchElement extends HTMLElement { places?: { id?: string }[] }
interface GMaps { importLibrary?: (name: string) => Promise<unknown> }
type GWindow = Window & { google?: { maps?: GMaps }; gm_authFailure?: () => void; __foodItalyMaps?: () => void };

const MIN = [4.5, 4];
const WAIT = 12000;
let refused = false;
let lib: Promise<unknown> | undefined;

/** Skrypt Google wchodzi dopiero przy pierwszej otwartej stronie z lokalami lub targami. */
function load(): Promise<unknown> {
  return (lib ??= new Promise<void>((ok, no) => {
    const w = window as GWindow, s = document.createElement('script');
    w.gm_authFailure = () => { refused = true; document.querySelectorAll('.g-box').forEach((b) => b.remove()); };
    w.__foodItalyMaps = ok;
    s.src = `https://maps.googleapis.com/maps/api/js?${new URLSearchParams({ key: KEY, v: 'weekly', loading: 'async', language: 'en', callback: '__foodItalyMaps' })}`;
    s.async = true;
    s.onerror = () => { lib = undefined; s.remove(); no(new Error('Google Maps did not load')); };
    document.head.append(s);
  }).then(() => (window as GWindow).google!.maps!.importLibrary!('places')));
}

function searchElement(textQuery: string, at: [number, number], kind: GoogleKind, minRating: number): SearchElement {
  const el = document.createElement('gmp-place-search') as SearchElement;
  el.setAttribute('selectable', '');
  const req = document.createElement('gmp-place-text-search-request');
  Object.assign(req, { textQuery, maxResultCount: 5, minRating, locationBias: { center: { lat: at[1], lng: at[0] }, radius: kind === 'eat' ? 6000 : 12000 },
    ...(kind === 'eat' ? { includedType: 'restaurant' } : {}) });
  el.append(document.createElement('gmp-place-all-content'), req);
  // Kliknięty lokal otwiera się w Mapach Google razem z opiniami.
  el.addEventListener('gmp-select', (e) => {
    const id = (e as Event & { place?: { id?: string } }).place?.id;
    if (id) window.open(`https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: textQuery, query_place_id: id })}`, '_blank', 'noopener');
  });
  return el;
}

/** Czeka na wynik listy: true, gdy coś znalazła. */
const settled = (el: SearchElement) => new Promise<boolean>((ok, no) => {
  const t = setTimeout(() => no(new Error('no answer from Google')), WAIT);
  el.addEventListener('gmp-load', () => { clearTimeout(t); ok(!!el.places?.length); }, { once: true });
  el.addEventListener('gmp-error', () => { clearTimeout(t); no(new Error('Google refused the search')); }, { once: true });
});

async function fill(el: HTMLElement) {
  const { google, code, town, dishes } = el.dataset, kind = google as GoogleKind;
  const { name, at } = townAt(code!, town!);
  const query = kind === 'eat' ? `ristorante cucina tipica ${(dishes ? dishes.split('|') : []).slice(0, 2).join(' ')} ${name} Italia` : `mercato alimentare ${name} Italia`;
  const box = document.createElement('div');
  box.className = 'g-box';
  try {
    await load();
    for (const min of MIN) {
      if (refused || !el.isConnected) return;
      const list = searchElement(query, at, kind, min), done = settled(list);
      box.replaceChildren(list);
      if (!box.isConnected) el.prepend(box);
      if (!(await done)) continue;
      const own = document.createElement('details'), sum = document.createElement('summary'), note = document.createElement('p');
      own.className = 'taste-more'; sum.textContent = 'Our own picks';
      note.className = 'eat-foot muted'; note.textContent = `Rated ${min} stars or more on Google Maps. Google does not verify reviews.`;
      own.append(sum, ...[...el.childNodes].filter((n) => n !== box));
      box.append(note); el.append(own);
      return;
    }
    box.remove();
  } catch (e) {
    box.remove(); delete el.dataset.done;
    console.warn('google-places:', e);
  }
}

/** Wypełnia widoczne listy `[data-google]` wewnątrz `root`; lista ręczna schodzi pod przycisk. */
export function fillGoogle(root: ParentNode) {
  if (!KEY || refused) return;
  root.querySelectorAll<HTMLElement>('[data-google]').forEach((el) => {
    if (el.dataset.done || el.closest('[hidden]')) return;
    el.dataset.done = '1';
    void fill(el);
  });
}
