import { renderCartSummary } from '../components/cart/cart-summary.ts';
import { renderEmptyCart } from '../components/cart/empty-cart.ts';
import { escapeHtml } from '../components/common/html.ts';
import { cartCatalog } from '../data/cart.ts';

export function renderCartPage(): string {
  return `<div class="container py-12 lg:py-20" data-cart-preview>
    <h1 class="sr-only">سبد خرید</h1>
    <div class="cart-layout grid items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(17rem,3fr)] lg:gap-10" data-cart-content hidden>
      <section class="min-w-0" aria-labelledby="cart-items-heading">
        <h2 id="cart-items-heading" class="sr-only">محصولات سبد خرید</h2>
        <ul class="grid gap-3" data-cart-catalog="${escapeHtml(JSON.stringify(cartCatalog))}"></ul>
        <p class="mt-3 text-sm text-status-failure empty:hidden" role="alert" data-cart-error></p>
      </section>
      ${renderCartSummary(0)}
    </div>
    ${renderEmptyCart(true)}
    <noscript>برای مشاهدهٔ سبد خرید جاوااسکریپت را فعال کنید.</noscript>
    <p class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-cart-status></p>
  </div>`;
}
