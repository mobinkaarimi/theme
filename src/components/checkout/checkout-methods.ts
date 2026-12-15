import { escapeHtml } from '../common/html.ts';
import { formatToman } from '../common/format.ts';
import type { PaymentMethod, ShippingMethod } from '../../types/checkout.ts';

interface CheckoutMethodsOptions {
  readonly shippingMethods: readonly ShippingMethod[];
  readonly paymentMethods: readonly PaymentMethod[];
  readonly selectedShippingId: string;
  readonly selectedPaymentId: string;
}

export function renderCheckoutMethods({
  shippingMethods, paymentMethods, selectedShippingId, selectedPaymentId,
}: CheckoutMethodsOptions): string {
  return `<section class="rounded-card border border-card-border/30 bg-white p-5 sm:p-6" aria-labelledby="checkout-shipping-heading">
    <h2 id="checkout-shipping-heading" class="mb-2 text-lg font-semibold leading-8">روش ارسال</h2>
    <p id="checkout-shipping-hint" class="mb-4 text-sm leading-6 text-card-muted">هزینه‌های ارسال نمونه‌اند و بر اساس نشانی محاسبه نمی‌شوند.</p>
    <fieldset class="grid min-w-0 gap-3">
      <legend class="sr-only">انتخاب روش ارسال</legend>
      ${shippingMethods.map((method) => `<label class="flex cursor-pointer items-start gap-3 rounded-xl bg-header p-4">
        <input type="radio" name="shipping_method" value="${escapeHtml(method.id)}" required${method.id === selectedShippingId ? ' checked' : ''} class="mt-1 size-4 shrink-0 accent-card-accent" data-shipping-method data-cost="${method.cost}" data-validate-field data-field-label="روش ارسال" data-required-message="یک روش ارسال انتخاب کنید." data-error-id="checkout-shipping-error" aria-describedby="checkout-shipping-hint checkout-shipping-error" />
        <span class="min-w-0 flex-1 text-sm leading-6">
          <span class="block font-medium">${escapeHtml(method.label)}</span>
          <span class="block text-xs leading-5 text-card-muted">${escapeHtml(method.description)}</span>
        </span>
        <span class="shrink-0 text-sm leading-6">${formatToman(method.cost)}</span>
      </label>`).join('\n')}
    </fieldset>
    <p id="checkout-shipping-error" class="mt-2 text-sm leading-6 text-danger" hidden></p>
  </section>
  <section class="rounded-card border border-card-border/30 bg-white p-5 sm:p-6" aria-labelledby="checkout-payment-heading">
    <h2 id="checkout-payment-heading" class="mb-4 text-lg font-semibold leading-8">روش پرداخت</h2>
    <fieldset class="grid min-w-0 gap-3">
      <legend class="sr-only">انتخاب روش پرداخت</legend>
      ${paymentMethods.map((method) => `<label class="flex cursor-pointer items-start gap-3 rounded-xl bg-header p-4">
        <input type="radio" name="payment_method" value="${escapeHtml(method.id)}" required${method.id === selectedPaymentId ? ' checked' : ''} class="mt-1 size-4 shrink-0 accent-card-accent" data-validate-field data-field-label="روش پرداخت" data-required-message="یک روش پرداخت انتخاب کنید." data-error-id="checkout-payment-error" aria-describedby="checkout-payment-error" />
        <span class="min-w-0 text-sm leading-6">
          <span class="block font-medium">${escapeHtml(method.label)}</span>
          <span class="block text-xs leading-5 text-card-muted">${escapeHtml(method.description)}</span>
        </span>
      </label>`).join('\n')}
    </fieldset>
    <p id="checkout-payment-error" class="mt-2 text-sm leading-6 text-danger" hidden></p>
  </section>`;
}
