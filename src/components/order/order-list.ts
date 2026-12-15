import { escapeHtml } from '../common/html.ts';
import { formatToman } from '../common/format.ts';
import { formatPersianDate } from '../common/date.ts';
import { renderOrderStatus } from './order-status.ts';
import type { MockOrder } from '../../types/order.ts';

export function renderOrderList(orders: readonly MockOrder[]): string {
  if (!orders.length) return `<div class="rounded-card bg-header px-6 py-10 text-center">
    <p class="text-base leading-7">هنوز سفارشی برای نمایش وجود ندارد.</p>
    <a href="%BASE_URL%products/" class="card-action mt-5 inline-block rounded-md bg-ink px-4 py-2 text-sm leading-6 text-white">مشاهده محصولات</a>
  </div>`;

  return `<div class="overflow-x-auto rounded-card border border-card-border/20" role="region" aria-label="فهرست سفارش‌ها" tabindex="0">
    <table class="w-full min-w-[34rem] border-collapse text-start text-sm leading-6">
      <caption class="sr-only">سفارش‌های نمونه؛ برای هر سفارش امکان مشاهدهٔ جزئیات وجود دارد.</caption>
      <thead class="bg-header"><tr>
        <th scope="col" class="px-4 py-3 text-start font-medium">شمارهٔ سفارش</th>
        <th scope="col" class="px-4 py-3 text-start font-medium">تاریخ</th>
        <th scope="col" class="px-4 py-3 text-start font-medium">وضعیت سفارش</th>
        <th scope="col" class="px-4 py-3 text-start font-medium">مبلغ کل</th>
        <th scope="col" class="px-4 py-3 text-start font-medium">جزئیات</th>
      </tr></thead>
      <tbody>
        ${orders.map((order) => `<tr class="border-t border-card-border/20">
          <th scope="row" class="px-4 py-4 text-start font-medium"><bdi dir="ltr">${escapeHtml(order.number)}</bdi></th>
          <td class="px-4 py-4"><time datetime="${escapeHtml(order.placedAt)}">${formatPersianDate(order.placedAt)}</time></td>
          <td class="px-4 py-4">${renderOrderStatus(order.orderStatus)}</td>
          <td class="whitespace-nowrap px-4 py-4">${formatToman(order.totals.total)}</td>
          <td class="px-4 py-4"><a href="${escapeHtml(order.url)}" class="text-card-accent underline underline-offset-4" aria-label="${escapeHtml(`مشاهده جزئیات سفارش ${order.number}`)}">مشاهده جزئیات</a></td>
        </tr>`).join('\n')}
      </tbody>
    </table>
  </div>`;
}
