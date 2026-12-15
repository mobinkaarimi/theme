import { renderSummaryTotal } from '../common/summary-total.ts';
import { renderCouponForm } from './coupon-form.ts';

export function renderCartSummary(total: number): string {
  return `<aside class="min-w-0 rounded-card bg-header p-6" aria-labelledby="cart-summary-heading">
    <h2 id="cart-summary-heading" class="sr-only">خلاصهٔ سبد خرید</h2>
    ${renderCouponForm()}
    ${renderSummaryTotal('cart-total', 'قیمت کل', total)}
    <a href="%BASE_URL%checkout/" class="card-action block w-full rounded-xl bg-ink px-4 py-2 text-center text-base leading-6 text-white">پرداخت</a>
  </aside>`;
}
