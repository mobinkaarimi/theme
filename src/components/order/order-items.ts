import { escapeHtml } from '../common/html.ts';
import { formatPersianNumber, formatToman } from '../common/format.ts';
import type { OrderItemSnapshot } from '../../types/order.ts';

type OrderItemSummary = Pick<OrderItemSnapshot, 'title' | 'url' | 'image' | 'quantity' | 'lineTotal'>;

export function renderOrderItems(items: readonly OrderItemSummary[], baseUrl = '%BASE_URL%'): string {
  return `<ul class="grid gap-5" aria-label="محصولات سفارش">
    ${items.map((item) => `<li class="flex items-start gap-3">
      <a href="${escapeHtml(item.url)}" class="block size-12 shrink-0 rounded-md border border-card-border bg-white p-0.5">
        <img src="${escapeHtml(baseUrl + item.image.src)}" width="${item.image.width}" height="${item.image.height}" alt="${escapeHtml(item.image.alt)}" decoding="async" class="h-full w-full object-contain" />
      </a>
      <div class="min-w-0">
        <h3 class="break-words text-sm font-medium leading-6"><a href="${escapeHtml(item.url)}" class="focus-visible:underline">${escapeHtml(item.title)}</a></h3>
        <p class="mt-1 text-xs leading-5 text-card-muted">تعداد: ${formatPersianNumber(item.quantity)}</p>
        <p class="text-sm leading-6">${formatToman(item.lineTotal)}</p>
      </div>
    </li>`).join('\n')}
  </ul>`;
}
