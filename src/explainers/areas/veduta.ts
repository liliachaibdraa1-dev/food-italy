// Rysowany widok okolicy w motywie „Dolce Vita”, zamiast izometrycznej planszy z voxeli: panorama jak na starym plakacie
// z podróży, z numerami miejsc z data/areas. Rysunek jest umowny (nie w skali), klocki z src/veduta.ts, a światło i farba z painted() w src/art.ts.
import './veduta.css';
import { closeTo } from '../close-to';
import { areaById, KIND_LABEL } from '../../areas';
import { painted, paintedCypress as cypress, paintedOlive, paintedPine as pine } from '../../art';
import { kit } from '../../veduta';
import { BOARDS, areaCity } from './boards';

const { C, P, L, D, at, arch, box, span, house, stacked, castle, dome, lighthouse, palm, sail, gulls, PAPER } = kit;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const parasol = (a: string) => L('M0 0V-20', 1.4) + P('M-13-18C-11-28 11-28 13-18Z', a, 1) + L('M-4-18Q-3-25 0-26Q3-25 4-18', 0.8);
const cabin = (a: string) => P(box(-6, -13, 12, 13), a, 1) + P('M-8-13L0-20L8-13Z', PAPER, 1) + D(arch(0, 0, 4, 8));
/** dawny zakład kąpielowy na palach w zatoce */
const baths = L(span(9, (i) => `M${-68 + i * 17} -10V10`), 2.4) + P(box(-78, -14, 156, 6), PAPER) + P(box(-66, -44, 132, 30), C.burro) + P(box(-70, -49, 140, 6), PAPER) + D(span(5, (i) => arch(-54 + i * 13, -14, 7, 18)) + span(3, (i) => arch(28 + i * 13, -14, 7, 18)))
  + P(box(-20, -66, 40, 18), C.burro) + P('M-24-66L0-82L24-66Z', C.cotto) + P(arch(0, -48, 14, 14), PAPER, 1) + at(-56, -49, P(box(-9, -14, 18, 14), PAPER, 1.1) + P('M-12-14L0-32L12-14Z', C.cotto, 1.1) + L('M0-32v-8')) + at(56, -49, P(box(-9, -14, 18, 14), PAPER, 1.1) + P('M-12-14L0-32L12-14Z', C.cotto, 1.1) + L('M0-32v-8'));
const boat = (a: string) => P('M-26-6C-18 0 18 0 27-9C27 0 22 8 16 9H-15C-22 8-25 0-26-6Z', a, 1.3) + L('M-24 0Q0 6 25-2M-4-1L-22 12M6-1L22 13', 1.1);
const waves = L(span(26, (i) => `M${20 + (i * 181) % 1150} ${402 + (i * 47) % 150}q7-5 14 0t14 0`), 1);

const MONDELLO = `${at(420, 120, gulls, 1.4)}
  ${P('M330 350L440 236L520 268L610 218L700 262L800 230L900 350Z', C.malva)}
  ${P('M930 350L1000 300L1060 316L1130 288L1200 306V350Z', C.malva)}
  ${P('M0 380V176L52 128L130 104L236 100L306 128L352 196L372 262L430 318L470 380Z', C.sabbia)}
  ${P('M0 176L52 128L130 104L236 100L306 128L322 152Q250 138 200 158T80 168T0 206Z', C.salvia)}
  ${L('M40 200L30 262M88 184l-6 70M150 176l4 84M214 168l-4 96M268 166l12 80M318 186l14 82M120 280l-6 40M246 284l8 44M348 280l24 34')}
  ${P('M0 380V318Q120 292 250 318T470 352V380Z', C.salvia)}
  ${P('M676 384L712 300L744 226L770 166L826 118L890 126L930 176L952 262L1000 330L1024 384Z', C.sabbia)}
  ${P('M770 166L826 118L890 126L930 176L936 200Q900 172 862 184T770 190L758 194Z', C.salvia)}
  ${L('M764 214l-14 60M806 204l-4 88M850 202l6 92M896 204l12 84M930 236l16 62M786 310l-6 40M880 312l8 40')}
  ${P('M664 384Q760 336 860 352T1028 384Z', C.salvia)}
  ${P('M930 384Q1000 344 1110 350T1200 348V384Z', C.salvia)}
  ${P('M410 384V352Q560 334 700 352V384Z', C.salvia)}
  ${at(92, 112, P(box(-20, -20, 40, 20), C.panna) + P('M-23-20L0-31L23-20Z', C.cotto) + at(-20, 0, P(box(-5, -34, 10, 34), PAPER, 1.1) + P('M-6-34L0-42L6-34Z', C.cotto, 1)) + D(arch(0, 0, 8, 12)))}
  ${at(236, 102, castle(C.rosa), 1.05)}
  ${at(60, 318, cypress(40))}${at(306, 330, cypress(44))}${at(322, 334, cypress(34))}${at(120, 316, paintedOlive(44, 9))}
  ${at(210, 350, stacked([C.panna, C.rosa, C.burro, PAPER]), 0.95)}${at(276, 352, pine(56))}${at(144, 346, palm(44))}
  ${house(436, 362, 34, 24, C.rosa)}${house(480, 358, 40, 30, C.panna)}${house(630, 358, 40, 26, C.burro)}${at(576, 356, P(box(-26, -28, 52, 28), PAPER) + at(0, -28, dome(10, 5, C.cotto, PAPER)) + D(arch(0, 0, 8, 15) + arch(-15, -6, 5, 11) + arch(15, -6, 5, 11)))}
  ${at(424, 364, palm(50))}${at(530, 360, palm(56))}${at(616, 360, palm(48))}${at(684, 362, pine(58))}
  ${P('M0 384H1200V560H0Z', C.cielo)}
  ${P('M0 384V398Q90 384 180 396T352 392L402 386Z', C.panna)}
  ${P('M392 384Q400 364 560 360T722 384Q730 402 690 412Q560 384 430 412Q388 404 392 384Z', C.panna)}
  ${P('M960 384Q990 372 1040 380T1200 378V396Q1120 386 1060 396T960 384Z', C.panna)}
  ${span(6, (i) => at(430 + i * 21, 378 - i * 1.4, cabin([C.cielo, C.rosa, C.burro][i % 3])))}
  ${span(9, (i) => at(444 + i * 29, 402 - Math.sin((i / 8) * Math.PI) * 14, parasol([C.cotto, C.burro, C.salvia, C.rosa][i % 4])))}
  ${waves}
  ${L('M560 392V424M568 392V424', 1.6)}${at(566, 446, baths, 1.12)}
  ${at(890, 372, lighthouse, 0.8)}
  ${at(1056, 372, stacked([C.burro, C.cotto, PAPER, C.rosa]), 0.72)}${at(1010, 378, palm(30))}
  ${P('M960 390l10-10l12 4l8-6l14 8l8 8Z', C.ombra, 1.1)}
  ${P('M1118 412Q1130 392 1156 390T1194 412Z', C.salvia)}${at(1158, 392, P('M-9 0L-7-26H7L9 0Z', C.sabbia) + P(box(-9, -30, 18, 5), PAPER, 1) + D(arch(0, -10, 4, 8)))}${at(1128, 366, stacked([PAPER, C.rosa, C.panna, C.burro]), 0.5)}
  ${at(300, 470, sail, 2)}${at(820, 452, sail, 1.6)}${at(930, 492, sail, 2.3)}
  ${at(160, 512, boat(C.cotto), 1.5)}${at(420, 524, boat(C.burro), 1.3)}${at(720, 520, boat(C.rosa), 1.4)}${at(1090, 470, boat(C.burro), 1.1)}`;

/** Rysunek i położenie numerów miejsc. */
export const VIEWS: Record<string, { art: string; pins: Record<string, [number, number]> }> = {
  'mondello-capo-gallo': { art: MONDELLO, pins: {
    'mondello-beach': [560, 330], addaura: [210, 372], 'capo-gallo': [846, 92], barcarello: [972, 412], sferracavallo: [1056, 316],
    'isola-delle-femmine': [1164, 332], 'santuario-santa-rosalia': [92, 50], 'castello-utveggio': [288, 36],
  } },
};

export function mountView(root: HTMLElement, close: () => void, areaId: string, spotId?: string) {
  const area = areaById(areaId)!, view = VIEWS[areaId], city = area.board && BOARDS[area.board] ? areaCity(area, BOARDS[area.board]) : undefined;
  const spots = area.spots.filter((s) => view.pins[s.id]);
  root.innerHTML = `<div class="mv">
    <header class="mv-head xp-bar"><div><p class="xp-kicker">Places</p><h1 class="xp-h1">${esc(area.name.en)}</h1></div><button type="button" class="xp-x" data-close aria-label="Close">✕<span> Close</span></button></header>
    <p class="mv-lede"><span>${esc(area.lede.en)}</span></p>
    <div class="mv-pic">${painted(1200, 560, view.art, spots.map((s, i) => { const [x, y] = view.pins[s.id]; return `<g class="mv-pin" data-pick="${esc(s.id)}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="${i + 1}. ${esc(s.name.en)}"><title>${esc(s.name.en)}</title><circle r="18"/><text y="7">${i + 1}</text></g>`; }).join(''), `Illustrated view of ${area.name.en}`)}</div>
    <p class="mv-note">An illustrated view from the sea, not to scale.</p>
    <div class="mv-list">${spots.map((s, i) => `<button type="button" class="mv-b" data-pick="${esc(s.id)}">${i + 1}. ${esc(s.name.en)}</button>`).join('')}</div>
    <section class="mv-card" aria-live="polite"></section></div>`;
  const card = root.querySelector<HTMLElement>('.mv-card')!, picks = [...root.querySelectorAll<HTMLElement | SVGElement>('[data-pick]')];
  const pic = root.querySelector<HTMLElement>('.mv-pic')!;
  const show = (id: string) => {
    // telefon: obraz jest szerszy niż ekran, więc przesuwa się do wybranego miejsca
    pic.scrollLeft = (view.pins[id][0] / 1200) * pic.scrollWidth - pic.clientWidth / 2;
    const s = spots.find((x) => x.id === id)!, t = city?.tags.find((x) => x.id === id);
    picks.forEach((b) => { const on = b.dataset.pick === id; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    card.innerHTML = `<p class="k">${esc(KIND_LABEL[s.kind])}</p><h2>${esc(s.name.en)}</h2><p>${esc(s.text.en)}</p>
      ${t?.more ? `<dl>${t.more.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
      ${t?.src ? `<p class="src">Sources: ${t.src.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join(', ')}</p>` : ''}
      <button type="button" class="mv-b" data-card>Open the card</button>`;
    card.querySelector<HTMLButtonElement>('[data-card]')!.onclick = () => closeTo(close, `#spot/${encodeURIComponent(id)}`);
  };
  picks.forEach((b) => {
    b.addEventListener('click', () => show(b.dataset.pick!));
    if (b instanceof SVGElement) b.addEventListener('keydown', (e) => { const k = (e as KeyboardEvent).key; if (k === 'Enter' || k === ' ') { e.preventDefault(); show(b.dataset.pick!); } });
  });
  root.querySelector<HTMLButtonElement>('[data-close]')!.onclick = close;
  show(spotId && view.pins[spotId] ? spotId : spots[0].id);
  return () => {};
}
