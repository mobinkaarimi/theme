import { formatToman } from '../common/format.ts';
import { renderSummaryTotal } from '../common/summary-total.ts';
import { escapeHtml } from '../common/html.ts';
import { cartCatalog } from '../../data/cart.ts';

export function renderOrderSummary(shippingCost: number, discount: number): string {
  return `<aside class="min-w-0 rounded-card bg-header p-5 sm:p-6" aria-labelledby="checkout-summary-heading" data-order-summary data-discount="${discount}">
    <h2 id="checkout-summary-heading" class="mb-6 text-lg font-semibold leading-8">خلاصهٔ سفارش</h2>
    <div data-cart-catalog="${escapeHtml(JSON.stringify(cartCatalog))}"></div>
    <dl class="mt-6 grid gap-3 border-t border-card-border/20 pt-5 text-sm leading-6">
      <div class="flex flex-wrap justify-between gap-2"><dt>جمع مبلغ محصولات</dt><dd data-checkout-subtotal></dd></div>
      <div class="flex flex-wrap justify-between gap-2"><dt>هزینهٔ ارسال</dt><dd data-checkout-shipping>${formatToman(shippingCost)}</dd></div>
      ${discount > 0 ? `<div class="flex flex-wrap justify-between gap-2 text-card-accent"><dt>تخفیف</dt><dd data-checkout-discount></dd></div>` : ''}
    </dl>
    ${renderSummaryTotal('checkout-total', 'مبلغ قابل پرداخت', 0)}
    <div class="mb-5">
      <label class="flex cursor-pointer items-start gap-2 text-sm leading-7">
        <input type="checkbox" name="terms" required class="mt-1.5 size-4 shrink-0 accent-card-accent" data-validate-field data-field-label="شرایط خرید" data-required-message="برای ادامه، شرایط خرید را بپذیرید." data-error-id="checkout-terms-error" aria-describedby="checkout-terms-hint checkout-terms-error" />
        <span><a href="#" class="text-card-accent underline underline-offset-4">شرایط خرید</a> را می‌پذیرم.</span>
      </label>
      <p id="checkout-terms-hint" class="mt-2 text-xs leading-5 text-card-muted">صفحهٔ شرایط خرید هنوز آماده نشده است؛ این گزینه فقط برای پیش‌نمایش فرم است.</p>
      <p id="checkout-terms-error" class="mt-2 text-sm leading-6 text-danger" hidden></p>
    </div>
    <button type="button" disabled class="card-action w-full rounded-xl bg-ink px-4 py-3 text-base leading-6 text-white disabled:cursor-default" data-checkout-submit aria-describedby="checkout-action-hint">ثبت سفارش و پرداخت</button>
    <p id="checkout-action-hint" class="mt-3 text-xs leading-6 text-card-muted">پس از بررسی فرم، نتیجهٔ موفق سفارش نمونه با روش ارسال پیش‌فرض نمایش داده می‌شود. هیچ سفارش یا پرداخت واقعی انجام نمی‌شود.</p>
    <p class="mt-4 text-sm leading-7 text-card-accent" role="status" aria-live="polite" aria-atomic="true" data-checkout-feedback></p>
  </aside>`;
}
