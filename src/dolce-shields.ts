// Herby stolic motywu „Dolce Vita”: owalne kamee z podwójną kreską tuszem, spłowiałym polem i jedną wyraźną figurą.
// Godła te same co w explainers/capitals/shields.ts, uproszczone do głowy albo sylwetki: na mapie kamea ma ok. 20 × 24 px.
// Pole 48 × 56, owal 21 × 25 wokół (24, 28).
import type { CapitalId } from './explainers/capitals/members';

const INK = '#1a1a1a', PAPER = '#fffdf8', RED = '#d9a18d', GOLD = '#efd595', BLUE = '#b3cbd0', GREEN = '#a3ad80';

const field = (c: string) => `<path d="M0 0H48V56H0Z" fill="${c}"/>`;
/** figura: kolor i kontur tuszem; ścieżka otwarta zostaje bez kreski na brakującym boku */
const S = (d: string, c = PAPER, w = 1.3) => `<path d="${d}" fill="${c}" stroke="${INK}" stroke-width="${w}"/>`;
const K = (d: string) => `<path d="${d}" fill="${INK}"/>`;
const L = (d: string, w = 1.1) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}"/>`;
/** połowa rysunku (prawa) i jej odbicie względem osi x = 24 */
const sym = (half: string) => half + `<g transform="matrix(-1 0 0 1 48 0)">${half}</g>`;
const g = (t: string, s: string) => `<g transform="${t}">${s}</g>`;

/** krzyż na całym polu o środku w (24, y) */
const cross = (y: number, c: string, w = 8) => { const a = w / 2; return S(`M${24 - a}-2V${y - a}H-2V${y + a}H${24 - a}V58H${24 + a}V${y + a}H50V${y - a}H${24 + a}V-2`, c); };
const crown = (x: number, y: number, k = 1) => g(`translate(${x} ${y}) scale(${k})`, S('M-8 4L-9.500-4L-4.800-.5L0-6L4.800-.5L9.500-4L8 4Z', GOLD) + K('M-9.500-6.200a1.500 1.500 0 1 0 .01 0M0-8.400a1.500 1.500 0 1 0 .01 0M9.500-6.200a1.500 1.500 0 1 0 .01 0'));
/** lilia o środku (0, 0), wysokość ok. 26 */
const lily = (c: string) => S('M-2 4C-3 0-6-3-9-2.500C-12-2-12 3-8.500 3.500C-9.500 7-15 5.500-15-.5C-15-7-7-9-3-1L0 3L3-1C7-9 15-7 15-.5C15 5.500 9.500 7 8.500 3.500C12 3 12-2 9-2.500C6-3 3 0 2 4Z', c)
  + S('M0-15C5-9 5.500-3 2 4H-2C-5.500-3-5-9 0-15Z', c) + S('M-2 7H2C2 10 4 12 6 13C3 14 1 14 0 17C-1 14-3 14-6 13C-4 12-2 10-2 7Z', c) + S('M-7 4H7V7H-7Z', c);
/** orzeł z rozpostartymi skrzydłami, głowa w lewo */
const eagle = (c: string, line = INK, feather = c === INK ? PAPER : INK) => {
  const half = `<path d="M23.800 20L27 20.500C29.500 22 31 20 31.500 16.500C32 13.500 33.500 11.500 36.500 10C36 12.500 37 14 39 14.500C37.800 16 38.200 17.800 40 19C38.300 20 38.300 22 39.300 24C37.300 24.300 36.700 26 37.300 28C35.300 28 34.300 29.300 34.300 31.500C32.300 31 31 32 30.500 33.500L28 36L29.500 39L33 39.500L31 41L32 44L28.700 42.200L26.500 40L28 48L25.800 46.500L23.800 50" fill="${c}" stroke="${line}" stroke-width="1.100"/><path d="M31 23L35 15M31.500 26L37 20M31 29L35.500 25" stroke="${feather}" stroke-width="${feather === GOLD ? 1.4 : 0.8}" fill="none"/>`;
  return sym(half) + `<path d="M27 22C27.500 18.500 28.500 16.500 27.800 13.500C27 10.500 23.500 9.300 20.800 10.800C18.500 11.300 16.300 12.800 16.300 16.800C17.500 15.600 18.800 15.300 20 15.600C21 17 21 19.500 20.500 22" fill="${c}" stroke="${line}" stroke-width="1.100"/><circle cx="22" cy="13.200" r=".9" fill="${c === INK ? PAPER : INK}"/>`;
};
/** głowa lwa na wprost, z grzywą */
const lion = (c: string) => S('M24 5L28 8L33 7L35.500 11.500L40 13.500L40 18.500L43 22.500L40.500 27L41 32L36.500 34.500L34.500 39L29.500 39.500L24 43.500L18.500 39.500L13.500 39L11.500 34.500L7 32L7.500 27L5 22.500L8 18.500L8 13.500L12.500 11.500L15 7L20 8Z', c)
  + sym(S('M23.800 12.500C27 12 29.500 13 31 14.500C33.500 12.500 36.500 15 34.500 18.500C35.500 22 34.500 25.500 32 28.500C32 33.500 28.500 36.500 23.800 36.500', PAPER) + K('M29 19.200a1.500 1.500 0 1 0 .01 0M23.800 25H27.600C27 27.500 25.500 28.500 23.800 29') + L('M23.800 28.500V31C25.500 33 28.500 32.500 29.500 30.500M26.500 17.500L31.500 16.500'));
/** głowa byka na wprost */
const bull = (c: string) => sym(S('M23.800 17C27 16.500 30 17.500 31.500 19.500C36 19.500 40 16 38.500 9C43.500 15 41.500 23.500 34 24.500L39.500 25.500C38.500 29 35 30 32 28.500C32 33 30 36.500 29.500 39C30.500 43 28 46 23.800 46', c)
  + K('M28 25.500a1.500 1.800 0 1 0 .01 0M26.300 39.500a1.300 1.100 0 1 0 .01 0')) + L('M20 18.500C22 21 26 21 28 18.500M18.700 36C21 34.500 27 34.500 29.300 36');
/** głowa konia, profil w lewo (jak skoczek szachowy) */
const horse = (c: string) => S('M20 11L23 5.500L25.500 10C33 12.500 37.500 20 37 30L36 42H17C17 35 23 32 24 26C20 28.500 18 28 16 31C14.500 33 11.500 32.500 10.500 30C10 27.500 12 25 13.500 22C14.500 17 16.500 13 20 11Z', c)
  + K('M19 18a1.300 1.300 0 1 0 .01 0M12.800 28a.9.9 0 1 0 .01 0') + L('M25.500 10C28 15 31 17 30.500 22M30.500 16C33 20 34.500 23 33.500 28M34 24C35 28 35.500 31 34.500 35') + S('M15 42H38V46H15Z', c);
/** głowa gryfa: zakrzywiony dziób, spiczaste ucho i skrzydło */
const griffin = (c: string) => S('M27 46C25 36 28 26 39.500 15.500C40.500 19 39.800 21 38.800 22.500C40.500 23 40.300 26 38.300 27.500C39.800 29 38.800 32 36.800 33C37.600 35.500 36 38 34 38.500C34.500 41 32.500 44 30.500 46Z', c)
  + S('M23 17L30 9.500L29.500 19C32.500 24 30.500 30 30.500 35C30.500 40 32 43 34 46H15C18 42.500 19.500 38 18.500 34C17.500 31.500 16 30.500 14.500 30.500C16 24 17 19 23 17Z', c)
  + S('M19.500 19C12.500 17.500 7.500 22 8 28.500C8.200 32 9 34.500 11.500 37C11.500 34 12.500 32.500 14 31.800C16.500 31.500 18.500 31 20 29.500C22 26 22 22 19.500 19Z', GOLD)
  + K('M23.500 21.500a1.500 1.500 0 1 0 .01 0') + L('M19.500 28.500L13 29.500M26 32L29 30M24.500 37L28.500 35M24 42L28.500 40');
const tower = (x: number, y: number, c = PAPER, k = 1) => g(`translate(${x} ${y}) scale(${k})`, S('M-5 8V-3H-6.500V-9H-3.500V-6.500H-1.500V-9H1.500V-6.500H3.500V-9H6.500V-3H5V8Z', c) + K('M-1.700 8V3.500a1.700 1.700 0 0 1 3.400 0V8Z'));

const ART: Record<CapitalId, string> = {
  milano: field(PAPER) + cross(28, RED, 9),
  genova: field(PAPER) + cross(32, RED, 9) + `<path d="M0 0H48V18H0Z" fill="${PAPER}" stroke="${INK}" stroke-width="1.100"/>` + crown(24, 12.500, 0.95),
  napoli: field(GOLD) + S('M-2 28H50V58H-2Z', RED),
  bari: field(PAPER) + S('M24-2H50V58H24Z', RED),
  firenze: field(PAPER) + g('translate(24 27) scale(1.120)', lily(RED)),
  torino: field(BLUE) + bull(GOLD),
  bologna: field(BLUE) + S('M-2 15H24V33H-2ZM24 33H50V58H24Z', PAPER) + S('M12.500 15H16.500V22H24V26H16.500V33H12.500V26H-2V22H12.500ZM31.500 33H35.500V40H50V44H35.500V58H31.500V44H24V40H31.500Z', RED)
    + S('M-2-2H50V15H-2Z', BLUE) + [16, 24, 32].map((x) => g(`translate(${x} 9.500) scale(.26)`, lily(GOLD))).join('') + L('M28 28L38 20M10 47L20 39', 1.6),
  venezia: field(RED) + sym(S('M30 34C38 34 43 28 43 16C40 17 39 18.500 38 20C38 15 36.500 12 34 9.500C32.500 11.500 32 13.500 31.500 16C30 13 28.500 11.500 26 11V30Z', PAPER) + L('M32 29C36 27 38 24 38 20M29.500 25C31.500 22 32 19 31.500 16'))
    + g('translate(7.800 13) scale(.675)', lion(GOLD)) + S('M13 41C17 39 21 39.500 24 41.500C27 39.500 31 39 35 41V50C31 48.500 27 49 24 51C21 49 17 48.500 13 50Z') + L('M24 41.500V51'),
  catanzaro: field(RED) + S('M10 58C12 36 18 28 24 28S36 36 38 58Z', GREEN) + S('M-4 58C-2 42 6 36 12 36S24 44 25 58ZM52 58C50 42 42 36 36 36S24 44 23 58Z', GREEN) + crown(24, 20, 1.100),
  matera: field(BLUE) + g('translate(6 15.500) scale(.75)', bull(PAPER)) + S('M18 19V9.500H20.800L24 14L27.200 9.500H30V19H27.200V14.500L24 18.800L20.800 14.500V19Z', GOLD, 1),
  cagliari: field(PAPER) + S('M-2-2H24V28H-2ZM24 28H50V58H24Z', RED) + S('M24-2H50V28H24ZM-2 28H24V58H-2Z', BLUE) + S('M12 5H16V14H24V18H16V28H12V18H3V14H12ZM32 28H36V38H46V42H36V52H32V42H24V38H32Z', PAPER, 1)
    + tower(33, 19) + tower(15, 37),
  campobasso: field(RED) + [13, 24, 35].map((x) => tower(x, 28, PAPER, 0.7)).join('') + [13, 24, 35].map((x) => tower(x, 41.500, PAPER, 0.7)).join('') + crown(24, 15.500, 0.8),
  perugia: field(RED) + griffin(PAPER),
  laquila: field(PAPER) + g('translate(2.400 5) scale(.9)', eagle(INK)) + crown(23.300, 10.500, 0.42),
  palermo: field(RED) + g('translate(1.200 .5) scale(.95)', eagle(GOLD)),
  trento: field(PAPER) + g('translate(1.200 .5) scale(.95)', eagle(INK, INK, GOLD)),
  roma: field(RED) + g('translate(1 1.500)', S('M15.500 9.500H20.500V15.500H26.500V20.500H20.500V26.500H15.500V20.500H9.500V15.500H15.500Z', GOLD)) + `<g font-family="'Bodoni Moda',Didot,serif" font-weight="700" font-size="11" text-anchor="middle" fill="${INK}"><text x="16" y="38">S</text><text x="23" y="41">P</text><text x="30" y="37">Q</text><text x="36" y="31">R</text></g>`,
  aosta: field(INK) + g('translate(8.200 17) scale(.66)', lion(PAPER)) + S('M-2-2H50V16H-2Z', RED) + S('M22-2H26V8H50V12H26V16H22V12H-2V8H22Z', PAPER, 1),
  trieste: field(RED) + S('M22.700 24H25.300V49H22.700Z') + sym(S('M23.800 27C28 27 31 30 34 28C38 25.500 37 20 33 18C41 17.500 44 25 40 31C36 36 28 34 23.800 32', PAPER)) + S('M24 6C28 13 28 19 25.300 25H22.700C20 19 20 13 24 6Z'),
  ancona: field(RED) + g('translate(3.400 11.500) scale(.86)', horse(GOLD)) + S('M-2-2H50V15H-2Z', BLUE) + [15, 24, 33].map((x) => g(`translate(${x} 9.500) scale(.27)`, lily(GOLD))).join(''),
};

const OVAL = 'M24 3C35.600 3 45 14.200 45 28S35.600 53 24 53S3 41.800 3 28S12.400 3 24 3Z', INNER = 'M24 6C33.900 6 42 15.800 42 28S33.900 50 24 50S6 40.200 6 28S14.100 6 24 6Z';

/** opis dla czytnika ekranu tam, gdzie kamea pokazuje co innego niż tarcza */
export const DOLCE_ALT: Partial<Record<CapitalId, string>> = {
  torino: 'Emblem of Torino: the head of a gold bull on blue',
  venezia: 'Emblem of Venezia: the winged lion of Saint Mark with an open book',
  matera: 'Emblem of Matera: the head of a silver ox under a gold letter M on blue',
  perugia: 'Emblem of Perugia: the head of a silver griffin on red',
  aosta: 'Emblem of Aosta: the head of a silver lion on black under a white cross on red',
  ancona: "Emblem of Ancona: the head of the knight's gold horse on red under three gold lilies on blue",
};

/** kamea w jednostkach tarczy (12 × 14), jak shieldArt */
export const dolceShield = (id: CapitalId) => `<g transform="scale(.25)" stroke-linejoin="round" stroke-linecap="round"><clipPath id="cameo-${id}"><path d="${INNER}"/></clipPath><path d="${OVAL}" fill="${PAPER}"/><g clip-path="url(#cameo-${id})">${ART[id]}</g><path d="${INNER}" fill="none" stroke="${INK}" stroke-width="1"/><path d="${OVAL}" fill="none" stroke="${INK}" stroke-width="1.900"/></g>`;
