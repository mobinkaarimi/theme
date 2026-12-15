import { formatPersianNumber } from '../common/format.ts';
import { escapeHtml } from '../common/html.ts';
import type { MobileNavigationItem } from '../../types/navigation.ts';

const icons: Record<MobileNavigationItem['icon'], string> = {
  home: '<path d="m3 10 7.7-6.7a2 2 0 0 1 2.6 0L21 10v9a2 2 0 0 1-2 2h-4v-6a3 3 0 0 0-6 0v6H5a2 2 0 0 1-2-2Z"/>',
  products: '<path d="M3 9 5 3.5h14L21 9a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM4.5 12v7a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7M10 21v-5h4v5"/>',
  categories: `<rect x="3" y="3" width="7" height="7" rx="2"/>
    <circle cx="17.5" cy="6.5" r="3.5"/>
    <rect x="3" y="14" width="7" height="7" rx="2"/>
    <rect x="14" y="14" width="7" height="7" rx="2"/>`,
  cart: '<path d="M4.5 7.5h15l1 11a2.5 2.5 0 0 1-2.5 2.7H6a2.5 2.5 0 0 1-2.5-2.7zM8.5 10V6a3.5 3.5 0 0 1 7 0v4"/>',
  profile: '<circle cx="12" cy="7" r="4.25"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
};

export function renderMobileNavigation(items: readonly MobileNavigationItem[], cartCount: number): string {
  const active = Math.max(0, items.findIndex((item) => item.current));
  const links = items.map(({ label, href, icon, current }, slot) => `<li style="--slot: ${slot}">
    <a href="${escapeHtml(href)}" class="mobile-nav__link"${current ? ` aria-current="${current}"` : ''}>
      <span class="mobile-nav__icon">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</svg>
        ${icon === 'cart' ? `<span class="mobile-nav__count" data-mobile-cart-count${cartCount ? '' : ' hidden'}>${formatPersianNumber(cartCount)}</span>` : ''}
      </span>
      <span class="mobile-nav__label">${escapeHtml(label)}</span>
    </a>
  </li>`).join('\n');

  // Resolve the fragment and any handoff before the deferred modules run.
  // A restored document reuses this same reader before its pageshow handler.
  return `<nav class="mobile-nav fixed inset-x-0 bottom-0 z-30 box-border lg:hidden" aria-label="ناوبری اصلی" data-mobile-nav style="--nav-position: ${active}">
    <div class="mobile-nav__rail relative mx-auto max-w-xl">
      <div aria-hidden="true" class="mobile-nav__indicator">
        <svg viewBox="0 -30 80 60">
          <circle cx="40" cy="-3" r="23" fill="var(--color-accent)"/>
        </svg>
      </div>
      <ul class="mobile-nav__links relative grid grid-cols-5">${links}</ul>
    </div>
  </nav>
  <script>
    (() => {
      const nav = document.currentScript.previousElementSibling;
      const links = Array.from(nav.querySelectorAll('a'));
      const section = links.find(link => link.hash && link.pathname === location.pathname);
      if (section && section.hash === location.hash) {
        links[0].removeAttribute('aria-current');
        section.setAttribute('aria-current', 'location');
        nav.style.setProperty('--nav-position', links.indexOf(section));
      }

      function prepare() {
        const activation = window.navigation?.activation;
        if (!activation?.from || activation.navigationType === 'reload') return;
        try {
          const key = 'secret-home:mobile-nav';
          const entry = JSON.parse(sessionStorage.getItem(key));
          if (!entry) return;
          sessionStorage.removeItem(key);
          if (entry.key !== activation.from.key || !Number.isInteger(entry.icon) || !links[entry.icon] ||
              !Number.isFinite(entry.slot) || entry.slot < 0 || entry.slot > links.length - 1) return;
          nav.style.setProperty('--nav-start', entry.slot);
          links[entry.icon].setAttribute('data-departing', '');
        } catch { /* Storage is optional. */ }
      }

      prepare();
      window.addEventListener('pageshow', event => { if (event.persisted) prepare(); });
    })();
  </script>`;
}
