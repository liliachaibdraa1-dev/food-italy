// Installable app: registers the service worker (scripts/sw.js) and offers the installation on phones.
import './app-install.css';

type InstallEvent = Event & { prompt(): Promise<void> };
const KEY = 'app-install-hidden';
const installed = matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true;
const hidden = () => { try { return localStorage.getItem(KEY) === '1'; } catch { return false; } };
const hide = () => { try { localStorage.setItem(KEY, '1'); } catch { /* shown again next time */ } };

function bar(text: string, install?: () => void) {
  if (hidden() || document.querySelector('.app-install')) return;
  const el = document.createElement('div');
  el.className = 'app-install';
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', 'Install the app');
  el.innerHTML = `<img src="${import.meta.env.BASE_URL}icons/icon-192.png" alt=""><p>${text}</p>${install ? '<button type="button" class="app-install-go">Install</button>' : ''}<button type="button" class="app-install-x" aria-label="Close">✕</button>`;
  el.querySelector('.app-install-go')?.addEventListener('click', () => { el.remove(); install?.(); });
  el.querySelector('.app-install-x')!.addEventListener('click', () => { hide(); el.remove(); });
  document.body.append(el);
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  addEventListener('load', () => {
    void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL }).catch(() => {});
    // the installed app keeps every map and drawing for offline use; the ordinary site does not
    if (installed) void navigator.serviceWorker.ready.then((r) => r.active?.postMessage('save-all'));
  });
}
if (!installed) {
  addEventListener('beforeinstallprompt', (e) => {
    if (!matchMedia('(max-width: 800px)').matches) return;
    e.preventDefault();
    setTimeout(() => bar('Keep Flavours of Italy on your phone.', () => void (e as InstallEvent).prompt()), 8000);
  });
  // iPhone and iPad have no install prompt, so the bar explains the menu
  if (/iPhone|iPad|iPod/.test(navigator.userAgent)) setTimeout(() => bar('To install the app, tap Share, then <b>Add to Home Screen</b>.'), 8000);
}
