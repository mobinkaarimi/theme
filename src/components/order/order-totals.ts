import { escapeHtml } from '../common/html.ts';
import { formatToman } from '../common/format.ts';
import { renderSummaryTotal } from '../common/summary-total.ts';
import type { MockOrder } from '../../types/order.ts';

export function renderOrderTotals(order: Pick<MockOrder, 'shipping' | 'totals'>, totalId: string): string {
  return `<dl class="mt-6 grid gap-3 border-t border-card-border/20 pt-5 text-sm leading-6">
    <div class="flex flex-wrap justify-between gap-2"><dt>جمع مبلغ محصولات</dt><dd>${formatToman(order.totals.subtotal)}</dd></div>
    <div class="flex flex-wrap justify-between gap-2"><dt>روش ارسال</dt><dd>${escapeHtml(order.shipping.label)}</dd></div>
    <div class="flex flex-wrap justify-between gap-2"><dt>هزینهٔ ارسال</dt><dd>${formatToman(order.totals.shipping)}</dd></div>
    ${order.totals.discount > 0 ? `<div class="flex flex-wrap justify-between gap-2 text-card-accent"><dt>تخفیف</dt><dd>${formatToman(order.totals.discount)}</dd></div>` : ''}
  </dl>${renderSummaryTotal(totalId, 'مبلغ سفارش نمونه', order.totals.total)}`;
}
