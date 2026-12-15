import { escapeHtml } from '../common/html.ts';
import { formatPersianDate } from '../common/date.ts';
import { renderBreadcrumb } from '../common/breadcrumb.ts';
import { renderOrderItems } from './order-items.ts';
import { renderOrderTotals } from './order-totals.ts';
import { fulfillmentStatusLabels, paymentStatusLabels, renderOrderStatus } from './order-status.ts';
import { canRetryMockPayment } from '../../features/order/preview-actions.ts';
import type { MockOrder } from '../../types/order.ts';

export function renderOrderDetail(order: MockOrder): string {
  const recipient = order.recipient;
  return `${renderBreadcrumb([
    { label: 'پیشخوان', href: '%BASE_URL%my-account/' },
    { label: 'سفارشات من', href: '%BASE_URL%my-account/orders/' },
    { label: order.number },
  ])}
  <section class="mt-5 rounded-card border border-card-border/20 bg-white p-5 sm:p-6" aria-labelledby="account-order-info-heading">
    <h2 id="account-order-info-heading" class="mb-5 text-lg font-semibold leading-8">اطلاعات سفارش</h2>
    <dl class="grid gap-5 text-sm leading-7 sm:grid-cols-2">
      <div><dt class="text-card-muted">شمارهٔ سفارش</dt><dd class="mt-1 font-medium"><bdi dir="ltr">${escapeHtml(order.number)}</bdi></dd></div>
      <div><dt class="text-card-muted">تاریخ سفارش</dt><dd class="mt-1"><time datetime="${escapeHtml(order.placedAt)}">${formatPersianDate(order.placedAt)}</time></dd></div>
      <div><dt class="text-card-muted">وضعیت سفارش</dt><dd class="mt-1">${renderOrderStatus(order.orderStatus)}</dd></div>
      <div><dt class="text-card-muted">وضعیت پرداخت</dt><dd class="mt-1">${escapeHtml(paymentStatusLabels[order.paymentStatus])}</dd></div>
      <div><dt class="text-card-muted">آماده‌سازی و تحویل</dt><dd class="mt-1">${escapeHtml(fulfillmentStatusLabels[order.fulfillmentStatus])}</dd></div>
      <div><dt class="text-card-muted">روش پرداخت</dt><dd class="mt-1">${escapeHtml(order.paymentMethod.label)}</dd></div>
    </dl>
    ${canRetryMockPayment(order) ? `<div class="mt-6 border-t border-card-border/20 pt-5">
      <a href="%BASE_URL%checkout/" class="card-action inline-block rounded-md bg-ink px-4 py-2 text-sm leading-6 text-white">تلاش دوباره برای پرداخت</a>
      <p class="mt-3 text-xs leading-6 text-card-muted">این لینک فقط صفحهٔ پرداخت نمونه را باز می‌کند؛ شماره یا مبلغ این سفارش منتقل نمی‌شود و هیچ پرداخت یا تغییری در سفارش انجام نمی‌دهد.</p>
    </div>` : ''}
    ${order.paymentStatus === 'pending' ? '<p class="mt-5 text-sm leading-7 text-card-accent">وضعیت پرداخت هنوز مشخص نیست؛ تا زمان تأیید، پرداخت را تکرار نکنید.</p>' : ''}
  </section>
  <section class="mt-6 rounded-card border border-card-border/20 bg-white p-5 sm:p-6" aria-labelledby="account-order-items-heading">
    <h2 id="account-order-items-heading" class="mb-5 text-lg font-semibold leading-8">اقلام سفارش</h2>
    ${renderOrderItems(order.items)}
  </section>
  <section class="mt-6 rounded-card border border-card-border/20 bg-white p-5 sm:p-6" aria-labelledby="account-order-totals-heading">
    <h2 id="account-order-totals-heading" class="text-lg font-semibold leading-8">خلاصهٔ مالی سفارش</h2>
    ${renderOrderTotals(order, `account-order-${order.id}-total`)}
  </section>
  <div class="mt-6 grid gap-6 xl:grid-cols-2">
    <section class="min-w-0 rounded-card bg-header p-5 sm:p-6" aria-labelledby="account-order-address-heading">
      <h2 id="account-order-address-heading" class="mb-4 text-lg font-semibold leading-8">گیرنده و نشانی ارسال</h2>
      <address class="text-sm not-italic leading-8">
        <p class="font-medium">${escapeHtml(recipient.name)}</p>
        <p>${escapeHtml(`${recipient.province}، ${recipient.city}`)}</p><p>${escapeHtml(recipient.address)}</p><p>${escapeHtml(recipient.building)}</p>
        <p>کد پستی: <bdi dir="ltr">${escapeHtml(recipient.postalCode)}</bdi></p>
        <p>موبایل ساختگی: <bdi dir="ltr">${escapeHtml(recipient.phone)}</bdi></p>
      </address>
    </section>
    <section class="min-w-0 rounded-card bg-header p-5 sm:p-6" aria-labelledby="account-order-tracking-heading">
      <h2 id="account-order-tracking-heading" class="mb-4 text-lg font-semibold leading-8">اطلاعات ارسال و رهگیری</h2>
      ${order.tracking ? `<dl class="grid gap-3 text-sm leading-7">
        <div><dt class="text-card-muted">حمل‌کننده</dt><dd>${escapeHtml(order.tracking.carrier)}</dd></div>
        <div class="min-w-0"><dt class="text-card-muted">کد رهگیری نمونه</dt><dd class="break-words"><bdi dir="ltr">${escapeHtml(order.tracking.number)}</bdi></dd></div>
        <div><dt class="text-card-muted">وضعیت نمونه</dt><dd>${escapeHtml(order.tracking.status)}</dd></div>
      </dl><p class="mt-4 text-xs leading-6 text-card-muted">این اطلاعات ساختگی است و به سامانهٔ حمل متصل نیست.</p>`
        : '<p class="text-sm leading-7 text-card-muted">اطلاعات رهگیری برای این سفارش نمونه موجود نیست.</p>'}
    </section>
  </div>
  <a href="%BASE_URL%my-account/orders/" class="mt-6 inline-block text-sm text-card-accent underline underline-offset-4">بازگشت به سفارشات من</a>`;
}
