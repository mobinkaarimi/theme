import { renderOrderResult } from '../components/order/order-result.ts';
import { mockOrders } from '../data/orders.ts';
import { orderResultStatuses } from '../data/order-result-statuses.ts';
import type { OrderResultStatus } from '../types/order.ts';

export function renderOrderResultPage(status: OrderResultStatus): string {
  return `<div class="container py-12 lg:py-16">${renderOrderResult(mockOrders[status], orderResultStatuses[status])}</div>`;
}
