import { renderAddressForm } from '../components/common/address-form.ts';
import { renderFormField } from '../components/common/form-field.ts';
import { renderCheckoutMethods } from '../components/checkout/checkout-methods.ts';
import { renderOrderSummary } from '../components/checkout/order-summary.ts';
import { renderEmptyCart } from '../components/cart/empty-cart.ts';
import { checkoutConfig } from '../data/checkout.ts';

export function renderCheckoutPage(): string {
  const shipping = checkoutConfig.shippingMethods.find((method) => method.id === checkoutConfig.defaultShippingId);
  const payment = checkoutConfig.paymentMethods.find((method) => method.id === checkoutConfig.defaultPaymentId);
  if (!shipping || !payment) throw new Error('Checkout default shipping/payment method is missing.');

  return `<div class="container py-10 lg:py-14">
    <h1 class="mb-5 text-2xl font-semibold leading-9">تکمیل سفارش</h1>
    ${renderEmptyCart(true)}
    <p id="checkout-preview-note" hidden class="mb-8 rounded-card bg-header px-5 py-4 text-sm leading-7 text-card-muted">
      این صفحه پیش‌نمایش تکمیل سفارش است.
      سفارش و پرداختی انجام نمی‌شود و اطلاعات فرم ارسال یا ذخیره نمی‌شود.
      صفحهٔ نتیجه نیز سفارش نمونه با روش ارسال پیش‌فرض را نشان می‌دهد؛ انتخاب‌های فرم به آن منتقل نمی‌شوند.
    </p>
    <noscript><p class="mb-6 text-sm leading-7 text-card-accent">برای تکمیل فرم پیش‌نمایش، جاوااسکریپت را فعال کنید. کنترل‌های فرم غیرفعال‌اند و اطلاعاتی ارسال نمی‌شود.</p></noscript>
    <form hidden method="post" action="%BASE_URL%checkout/" aria-describedby="checkout-preview-note" data-checkout-form data-success-preview-url="%BASE_URL%order-result/success/">
      <fieldset disabled class="min-w-0" data-checkout-controls>
        <legend class="sr-only">اطلاعات و روش‌های تکمیل سفارش نمونه</legend>
        <div class="grid items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(19rem,3fr)] lg:gap-10">
          <div class="grid min-w-0 gap-6">
            ${renderAddressForm('checkout-address')}
            ${renderCheckoutMethods({
              shippingMethods: checkoutConfig.shippingMethods,
              paymentMethods: checkoutConfig.paymentMethods,
              selectedShippingId: shipping.id,
              selectedPaymentId: payment.id,
            })}
            <div class="rounded-card border border-card-border/30 bg-white p-5 sm:p-6">
              ${renderFormField({ id: 'checkout-notes', label: 'توضیحات سفارش', type: 'textarea', rows: 3 })}
            </div>
          </div>
          ${renderOrderSummary(shipping.cost, checkoutConfig.discount)}
        </div>
      </fieldset>
      <p class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-checkout-status></p>
    </form>
  </div>`;
}
