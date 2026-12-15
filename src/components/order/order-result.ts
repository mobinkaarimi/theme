import { escapeHtml } from '../common/html.ts';
import { formatToman } from '../common/format.ts';
import { renderOrderItems } from './order-items.ts';
import { renderOrderTotals } from './order-totals.ts';
import { fulfillmentStatusLabels, orderStatusLabels, orderToneClasses, paymentStatusLabels } from './order-status.ts';
import { canRetryMockPayment } from '../../features/order/preview-actions.ts';
import type { MockOrder, OrderResultConfig, OrderResultIcon } from '../../types/order.ts';

// No matching status icons were supplied. Small inline SVGs use the current tone.
const iconPaths: Readonly<Record<OrderResultIcon, string>> = {
  check: '<path d="m6 12 4 4 8-8" />',
  cross: '<path d="m7 7 10 10M17 7 7 17" />',
  clock: '<circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" />',
  ban: '<circle cx="12" cy="12" r="8" /><path d="m6.5 6.5 11 11" />',
  'box-cancelled': '<path d="m4 7 8-4 8 4v10l-8 4-8-4V7Zm0 0 8 4 8-4M12 11v10M8 5l8 4m-2 5 4 4m0-4-4 4" />',
};

export function renderOrderResult(order: MockOrder, config: OrderResultConfig): string {
  const actionHref = config.action.target === 'order-details' ? order.url
    : config.action.target === 'retry-payment' ? '%BASE_URL%checkout/' : '%BASE_URL%cart/';
  const showAction = config.action.target !== 'retry-payment' || canRetryMockPayment(order);
  const facts = [
    { label: 'شمارهٔ سفارش نمونه', value: order.number },
    { label: 'مبلغ سفارش نمونه', value: formatToman(order.totals.total) },
    { label: 'وضعیت پرداخت', value: paymentStatusLabels[order.paymentStatus] },
    { label: 'وضعیت سفارش', value: orderStatusLabels[order.orderStatus] },
    { label: 'آماده‌سازی و ارسال', value: fulfillmentStatusLabels[order.fulfillmentStatus] },
    { label: 'روش پرداخت', value: order.paymentMethod.label },
  ];

  return `<section class="mx-auto max-w-3xl rounded-card border border-card-border/20 bg-header px-5 py-8 text-center sm:p-10" aria-labelledby="order-result-heading">
    <p class="mb-6 text-sm font-medium leading-6 text-card-accent">پیش‌نمایش آزمایشی نتیجهٔ سفارش</p>
    <span class="mx-auto flex size-16 items-center justify-center rounded-full ${orderToneClasses[config.tone]}" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false">${iconPaths[config.icon]}</svg>
    </span>
    <h1 id="order-result-heading" class="mt-6 text-xl font-semibold leading-9 sm:text-2xl">${escapeHtml(config.heading)}</h1>
    <p class="mx-auto mt-3 max-w-xl text-sm leading-7 text-card-muted">${escapeHtml(config.message)}</p>
    <dl class="mt-8 grid gap-x-6 gap-y-5 rounded-xl bg-white p-5 text-start sm:grid-cols-2">
      ${facts.map((fact) => `<div class="min-w-0"><dt class="text-xs leading-5 text-card-muted">${escapeHtml(fact.label)}</dt><dd class="mt-1 break-words text-base font-medium leading-7"><bdi>${escapeHtml(fact.value)}</bdi></dd></div>`).join('\n')}
    </dl>
    <p class="mt-5 text-xs leading-6 text-card-muted">این صفحه فقط نمایش یک سفارش نمونه با روش «${escapeHtml(order.shipping.label)}» است و تأیید پرداخت واقعی محسوب نمی‌شود. مبلغ و وضعیت آن از اطلاعات فرم شما یا درگاه بانکی دریافت نشده‌اند.</p>
    ${showAction ? `<a href="${escapeHtml(actionHref)}" class="card-action mt-6 inline-block rounded-md bg-ink px-5 py-2 text-sm leading-6 text-white">${escapeHtml(config.action.label)}</a>` : ''}
    ${config.action.target !== 'order-details' ? `<a href="${escapeHtml(order.url)}" class="mt-4 block text-sm text-card-accent underline underline-offset-4">مشاهده جزئیات سفارش نمونه</a>` : ''}
    ${config.showSummary ? `<section class="mt-8 rounded-xl bg-white p-5 text-start sm:p-6" aria-labelledby="order-details">
      <h2 id="order-details" class="mb-5 text-lg font-semibold leading-8" tabindex="-1">جزئیات سفارش نمونه</h2>
      ${renderOrderItems(order.items)}
      ${renderOrderTotals(order, 'order-result-total')}
    </section>` : ''}
    <a href="%BASE_URL%products/" class="mt-6 inline-block text-sm leading-6 text-card-accent underline underline-offset-4">بازگشت به فروشگاه</a>
  </section>`;
}
