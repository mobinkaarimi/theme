import { escapeHtml } from '../common/html.ts';
import { renderOrderList } from '../order/order-list.ts';
import { renderOrderStatus } from '../order/order-status.ts';
import type { AccountNavigationItem, MockCustomer } from '../../types/account.ts';
import type { MockOrder } from '../../types/order.ts';

export function renderAccountDashboard(customer: MockCustomer, orders: readonly MockOrder[], navigation: readonly AccountNavigationItem[]): string {
  const recent = orders.slice(0, 3);
  const latest = orders[0];
  const ordersLink = navigation.find((item) => item.id === 'orders');
  const shortcuts = navigation.filter((item) => !['dashboard', 'logout'].includes(item.id));

  return `<section class="rounded-card border border-card-border/20 bg-white p-5 sm:p-6" aria-labelledby="account-welcome-heading">
    <h2 id="account-welcome-heading" class="text-lg font-semibold leading-8">سلام، ${escapeHtml(`${customer.firstName} ${customer.lastName}`)}</h2>
    <p class="mt-2 text-sm leading-7 text-card-muted">به پیشخوان نمونهٔ سکرت هوم خوش آمدید.</p>
    <dl class="mt-5 grid gap-5 text-sm leading-6 sm:grid-cols-2">
      <div><dt class="text-card-muted">شماره موبایل ساختگی</dt><dd class="mt-1"><bdi dir="ltr">${escapeHtml(customer.phone)}</bdi></dd></div>
      <div class="min-w-0"><dt class="text-card-muted">ایمیل ساختگی</dt><dd class="mt-1 break-words"><bdi dir="ltr">${escapeHtml(customer.email)}</bdi></dd></div>
    </dl>
    ${latest ? `<div class="mt-5 flex flex-wrap items-center gap-3 border-t border-card-border/20 pt-5 text-sm leading-6">
      <span>آخرین سفارش نمونه:</span><a href="${escapeHtml(latest.url)}" class="text-card-accent underline underline-offset-4"><bdi dir="ltr">${escapeHtml(latest.number)}</bdi></a>${renderOrderStatus(latest.orderStatus)}
    </div>` : ''}
  </section>
  <nav class="my-6" aria-label="دسترسی سریع حساب">
    <ul class="grid gap-4 sm:grid-cols-3">
      ${shortcuts.map((item) => `<li class="min-w-0 rounded-card bg-header p-4 text-sm leading-7">${item.href
        ? `<a href="${escapeHtml(item.href)}" class="block font-medium text-card-accent">${escapeHtml(item.label)}</a>`
        : `<span aria-disabled="true">${escapeHtml(item.label)}<span class="block text-xs text-card-muted">${escapeHtml(item.placeholder ?? 'پیش‌نمایش')}</span></span>`}</li>`).join('\n')}
    </ul>
  </nav>
  <section aria-labelledby="account-recent-orders-heading">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 id="account-recent-orders-heading" class="text-lg font-semibold leading-8">آخرین سفارش‌ها</h2>
      ${ordersLink?.href ? `<a href="${escapeHtml(ordersLink.href)}" class="text-sm text-card-accent underline underline-offset-4">همهٔ سفارش‌ها</a>` : ''}
    </div>
    ${renderOrderList(recent)}
  </section>`;
}
