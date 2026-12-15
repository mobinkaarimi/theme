import { formatPersianNumber } from './components/common/format.ts';
import { watchCart } from './features/cart/store.ts';

watchCart((quantities) => {
  const count = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);
  const badge = document.querySelector<HTMLElement>('[data-mobile-cart-count]');
  if (badge) {
    badge.textContent = formatPersianNumber(count);
    badge.hidden = count === 0;
  }
  const desktopBadge = document.querySelector<HTMLElement>('[data-cart-badge]');
  if (desktopBadge) desktopBadge.hidden = count === 0;
});

function initializeMobileNavigation(nav: HTMLElement): void {
  const mobile = window.matchMedia('(width < 64rem)');
  const root = document.documentElement;
  const nearTop = 48;
  const hideDistance = 16;
  const revealDistance = 8;
  let frame = 0;
  let anchor = 0;

  // Ignore elastic scrolling beyond either end of the document.
  const position = () => Math.max(0, Math.min(window.scrollY, root.scrollHeight - root.clientHeight));

  function show(): void {
    nav.removeAttribute('data-hidden');
    anchor = position();
  }

  function update(): void {
    frame = 0;
    const y = position();
    if (y <= nearTop || nav.matches(':focus-within')) {
      show();
      return;
    }

    // Measure accumulated travel from the last direction change, including slow drags.
    if (nav.hasAttribute('data-hidden')) {
      anchor = Math.max(anchor, y);
      if (anchor - y >= revealDistance) show();
    } else {
      anchor = Math.min(anchor, y);
      if (y - anchor >= hideDistance) {
        nav.setAttribute('data-hidden', '');
        anchor = y;
      }
    }
  }

  function onScroll(): void {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function syncViewport(): void {
    cancelAnimationFrame(frame);
    frame = 0;
    show();
    if (mobile.matches) window.addEventListener('scroll', onScroll, { passive: true });
    else {
      window.removeEventListener('scroll', onScroll);
      stop();
    }
  }

  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a'));
  const section = links.find((link) => link.hash && document.getElementById(link.hash.slice(1)));
  let travel: Animation | undefined;
  let fade: Animation | undefined;
  let restore: Animation | undefined;

  function currentSlot(): number {
    return Number(nav.style.getPropertyValue('--nav-start') || getComputedStyle(nav).getPropertyValue('--nav-position'));
  }

  function floatingLink(): HTMLAnchorElement {
    return links.find((link) => link.hasAttribute('data-departing'))
      ?? links.find((link) => link.hasAttribute('aria-current')) ?? links[0];
  }

  function stop(): void {
    travel?.cancel();
    fade?.cancel();
    restore?.cancel();
    fade = undefined;
    nav.style.removeProperty('--nav-start');
    nav.querySelector('[data-departing]')?.removeAttribute('data-departing');
  }

  function move(from: number, previous: HTMLAnchorElement): void {
    stop();
    const to = Number(nav.style.getPropertyValue('--nav-position'));
    if (!mobile.matches || !motion.matches || !CSS.registerProperty || from === to) return;

    // A fractional RTL column remains valid during a resize or a second tap.
    travel = nav.animate(
      [{ '--nav-position': String(from) }, { '--nav-position': String(to) }],
      { duration: 310 + 22 * Math.abs(to - from), easing: 'cubic-bezier(0.32, 0.68, 0.22, 1)' },
    );

    const outgoing = previous.querySelector('.mobile-nav__icon');
    const incoming = links[to].querySelector('.mobile-nav__icon');
    if (!outgoing || !incoming || outgoing === incoming) return;
    previous.setAttribute('data-departing', '');
    // Keep a glyph visible through the exchange, including on slower frames.
    const exit = outgoing.animate([{ opacity: 1 }, { opacity: 0.4 }], { duration: 75, fill: 'forwards' });
    fade = exit;
    exit.onfinish = () => {
      if (fade !== exit) return;
      previous.removeAttribute('data-departing');
      exit.cancel();
      restore = outgoing.animate([{ opacity: 0 }, {}], 110);
      fade = incoming.animate([{ opacity: 0.4 }, { opacity: 1 }], 105);
    };
  }

  // Only the homepage has two destinations in the same document.
  function syncSection(): void {
    if (!section) return;
    const home = links[0];
    const active = location.hash === section.hash ? section : home;
    const inactive = active === section ? home : section;
    inactive.removeAttribute('aria-current');
    active.setAttribute('aria-current', active === section ? 'location' : 'page');
    nav.style.setProperty('--nav-position', String(links.indexOf(active)));
  }

  // Pass only the painted column and glyph to the next same-origin document.
  window.addEventListener('pageswap', (event) => {
    const activation = event.activation;
    if (!event.viewTransition || !activation?.from || activation.navigationType === 'reload' ||
        !mobile.matches || !motion.matches || nav.hasAttribute('data-hidden')) return;
    const entry = { key: activation.from.key, slot: currentSlot(), icon: links.indexOf(floatingLink()) };
    try {
      sessionStorage.setItem('secret-home:mobile-nav', JSON.stringify(entry));
    } catch { /* Keep the native link behavior if storage is unavailable. */ }
  });

  function resume(): void {
    syncSection();
    if (!nav.style.getPropertyValue('--nav-start')) return;
    // WebKit can advance a document's animation clock before its first paint.
    requestAnimationFrame(() => {
      const start = nav.style.getPropertyValue('--nav-start');
      if (start) move(Number(start), floatingLink());
    });
  }

  resume();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) resume();
    syncViewport();
  });
  window.addEventListener('pagehide', stop);
  window.addEventListener('hashchange', () => {
    if (!section || section.hasAttribute('aria-current') === (location.hash === section.hash)) return;
    const from = currentSlot();
    const previous = floatingLink();
    syncSection();
    move(from, previous);
    show();
  });
  motion.addEventListener('change', stop);
  nav.addEventListener('focusin', show);
  mobile.addEventListener('change', syncViewport);
  syncViewport();
}

document.querySelectorAll<HTMLElement>('[data-mobile-nav]').forEach(initializeMobileNavigation);
