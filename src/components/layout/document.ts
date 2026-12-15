import { escapeHtml } from '../common/html.ts';
import { cartLimits } from '../../data/cart.ts';
import { renderHeader } from './header.ts';
import { renderMobileNavigation } from './mobile-navigation.ts';
import { renderFooter } from './footer.ts';
import type { FooterNavigation, MobileNavigationItem, NavigationItem } from '../../types/navigation.ts';

interface DocumentOptions {
  readonly title: string;
  readonly description: string;
  readonly content: string;
  readonly navigation: readonly NavigationItem[];
  readonly mobileNavigation: readonly MobileNavigationItem[];
  readonly footerNavigation: FooterNavigation;
  readonly entry?: string;
  readonly stylesheet?: string;
}

export function renderDocument({
  title, description, content, navigation, mobileNavigation, footerNavigation, entry, stylesheet,
}: DocumentOptions): string {
  // The browser checks the opt-in before deferred styles can be ready.
  // Hand off the live navigation position without a second page snapshot.
  return `<!doctype html>
<html lang="fa" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="description" content="${escapeHtml(description)}" />
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="data:," />
    <link rel="preload" href="%BASE_URL%assets/fonts/Morabba-Medium.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/src/styles/main.css" />
    ${stylesheet ? `<link rel="stylesheet" href="${escapeHtml(stylesheet)}" />` : ''}
    <style>
      @media (width < 64rem) and (prefers-reduced-motion: no-preference) {
        @view-transition { navigation: auto; }
        :root { view-transition-name: none; }
      }
    </style>
  </head>
  <body class="flex min-h-dvh flex-col" data-cart-limits="${escapeHtml(JSON.stringify(cartLimits))}">
    ${renderHeader(navigation)}
    ${renderMobileNavigation(mobileNavigation, 0)}
    <main id="main-content" class="grow">${content}</main>
    ${renderFooter(footerNavigation)}
    <script type="module" src="/src/mobile-navigation.ts"></script>
    ${entry ? `<script type="module" src="${escapeHtml(entry)}"></script>` : ''}
  </body>
</html>`;
}
