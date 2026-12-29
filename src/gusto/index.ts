// „Il tuo gusto”: test smaku na pełnym ekranie zamiast paszportu. Start, sześć wyborów z obrazów, wynik z losangem,
// pięć dań, region i karta do udostępnienia. Reguły: ./profile.ts, rysunki: ./card.ts.
import './gusto.css';
import type { MountExplainer } from '../explainers';
import { closeTo } from '../explainers/close-to';
import { regionName } from '../strings';
import { dishStamp } from '../stamp';
import { dolcePanel } from '../dolce-dishes';
import type { DishEntry } from '../data';
import { QUESTIONS, TYPES, matches, optionDish, order, profileOf, rankRegions, saveCode, savedCode } from './profile';
import { diamondSvg, storyCard } from './card';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const nameOf = (d: DishEntry) => (d.name.en && d.name.en !== d.name.it ? `<strong>${esc(d.name.it)}</strong><small>${esc(d.name.en)}</small>` : `<strong>${esc(d.name.it)}</strong>`);

export const mount: MountExplainer = (root, close, ctx) => {
  root.innerHTML = `<div class="gu"><header class="gu-top"><p class="gu-brand">Il tuo gusto</p><button type="button" class="gu-x" aria-label="Close">✕</button></header><main class="gu-main" tabindex="-1"></main></div>`;
  const main = root.querySelector<HTMLElement>('.gu-main')!;
  const userClose = () => { ctx.onUserClose?.(); close(); };
  root.querySelector<HTMLButtonElement>('.gu-x')!.onclick = userClose;
  let code = '', dead = false;
  const show = (html: string, focus = true) => { main.innerHTML = html; main.scrollTop = 0; if (focus) main.focus({ preventScroll: true }); };
  const on = (sel: string, f: (el: HTMLElement) => void) => main.querySelectorAll<HTMLElement>(sel).forEach((el) => el.addEventListener('click', () => f(el)));

  function start(focus = true) {
    code = '';
    const pics = ['radicchio-di-treviso', 'cannolo', 'cacio-e-pepe', 'bergamotto'].map(optionDish).filter((d): d is DishEntry => !!d);
    show(`<section class="gu-start"><div class="gu-pics" aria-hidden="true">${pics.map((d) => dishStamp(d)).join('')}</div>
      <p class="gu-kicker">Six quick choices</p><h1>What is your Italian taste?</h1>
      <p class="gu-lead">Pick what you would eat. You get your taste profile, five dishes to try and the region of Italy that eats like you.</p>
      <button type="button" class="gu-btn" data-go>Start</button>
      <p class="gu-small">Taste scores are our own estimates, from 0 to 5 for each dish. This is a game, not a sensory test.</p></section>`, focus);
    on('[data-go]', () => ask());
  }

  function ask() {
    const i = code.length, q = QUESTIONS[i];
    show(`<section class="gu-ask"><div class="gu-steps" role="img" aria-label="Question ${i + 1} of ${QUESTIONS.length}">${QUESTIONS.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'now' : ''}"></i>`).join('')}</div>
      <p class="gu-num">${esc(q.it)}</p><h1>${esc(q.en)}</h1>
      <div class="gu-opts">${q.options.map((id, k) => { const d = optionDish(id)!; return `<button type="button" class="gu-opt" data-pick="${k}">${dishStamp(d)}<span>${nameOf(d)}</span></button>`; }).join('')}</div>
      <button type="button" class="gu-link" data-back>← ${i ? 'Previous choice' : 'Back'}</button></section>`);
    on('[data-pick]', (b) => { code += b.dataset.pick; if (code.length < QUESTIONS.length) ask(); else { saveCode(code); result(code); } });
    on('[data-back]', () => { if (!code) start(); else { code = code.slice(0, -1); ask(); } });
  }

  function result(c: string, focus = true) {
    const p = profileOf(c), [a, b] = order(p), t = TYPES[a], list = matches(p), rank = rankRegions(p), top = regionName(rank[0]);
    show(`<section class="gu-res">
      <div class="gu-hero"><div><p class="gu-kicker">Your Italian taste</p><h1>${esc(t.it)}</h1><p class="gu-type">${esc(t.en)}, with ${esc(TYPES[b].side)}</p>
        <p class="gu-lead">${esc(t.text)}</p>
        <div class="gu-acts"><button type="button" class="gu-btn" data-share>Get my story card</button><button type="button" class="gu-link" data-again>Try again</button></div>
        <p class="gu-status" role="status"></p></div>
        ${diamondSvg(p)}</div>
      <h2><span>I</span>Five dishes for you</h2>
      <div class="gu-dishes">${list.map((d) => `<button type="button" class="gu-dish" data-dish="${esc(d.id)}">${dishStamp(d)}<span>${nameOf(d)}<em>${esc(regionName(d.region))}</em></span></button>`).join('')}</div>
      <div class="gu-two"><div><h2><span>II</span>Your region</h2><p class="gu-region">${esc(top)}</p><p>Of the 20 regions, its dishes come closest to your profile. Then come ${esc(regionName(rank[1]))} and ${esc(regionName(rank[2]))}.</p>
        <p class="gu-acts"><button type="button" class="gu-btn line" data-region="${rank[0]}">Open ${esc(top)}</button><button type="button" class="gu-link" data-map>See my map of Italy</button></p></div>
        <div><h2><span>III</span>Good to know</h2><p class="gu-note">${esc(t.note)}</p><p class="gu-small">Dish scores are our own estimates, from 0 to 5. This is a game, not a sensory test.</p></div></div></section>`, focus);
    on('[data-again]', () => { code = ''; ask(); });
    on('[data-dish]', (el) => closeTo(close, `#dish/${encodeURIComponent(el.dataset.dish!)}`));
    on('[data-region]', (el) => closeTo(close, `#region/${el.dataset.region}`));
    on('[data-map]', () => closeTo(close, '#map/taste'));
    const status = main.querySelector<HTMLElement>('.gu-status')!;
    on('[data-share]', (el) => { void (async () => {
      const btn = el as HTMLButtonElement;
      btn.disabled = true; status.textContent = 'Drawing your card…';
      try {
        const blob = await storyCard(p, list.map((d) => ({ name: d.name.it, region: regionName(d.region), img: dolcePanel(d.id) })), top);
        if (dead) return;
        const file = new File([blob], 'my-italian-taste.png', { type: 'image/png' });
        const touch = matchMedia('(pointer: coarse)').matches;
        if (touch && navigator.canShare?.({ files: [file] })) {
          try { await navigator.share({ files: [file] }); status.textContent = ''; return; } catch (e) { if ((e as Error).name === 'AbortError') { status.textContent = ''; return; } }
        }
        const u = URL.createObjectURL(blob), link = document.createElement('a');
        link.href = u; link.download = file.name; link.click();
        setTimeout(() => URL.revokeObjectURL(u), 20_000);
        status.textContent = 'Your card is in your downloads. Add it to your Instagram story.';
      } catch (e) { console.error(e); status.textContent = 'The card could not be drawn. Please try again.'; }
      finally { btn.disabled = false; }
    })(); });
  }

  const saved = savedCode();
  if (saved) result(saved); else start();
  return () => { dead = true; };
};
