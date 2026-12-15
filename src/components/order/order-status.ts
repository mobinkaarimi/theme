import { escapeHtml } from '../common/html.ts';
import type { OrderFulfillmentStatus, OrderPaymentStatus, OrderResultTone, OrderStatus } from '../../types/order.ts';

export const orderToneClasses: Readonly<Record<OrderResultTone, string>> = {
  success: 'bg-status-success/10 text-status-success',
  failure: 'bg-status-failure/10 text-status-failure',
  pending: 'bg-status-pending/10 text-status-pending',
  neutral: 'bg-card-accent/10 text-card-accent',
};

export const orderStatusLabels: Readonly<Record<OrderStatus, string>> = {
  'pending-payment': 'در انتظار پرداخت', processing: 'در حال پردازش', completed: 'تکمیل‌شده',
  cancelled: 'لغوشده', failed: 'ناموفق', refunded: 'مستردشده',
};
export const paymentStatusLabels: Readonly<Record<OrderPaymentStatus, string>> = {
  paid: 'موفق', failed: 'ناموفق', cancelled: 'پرداخت لغوشده', pending: 'در انتظار تأیید', unpaid: 'پرداخت‌نشده', refunded: 'مستردشده',
};
export const fulfillmentStatusLabels: Readonly<Record<OrderFulfillmentStatus, string>> = {
  unfulfilled: 'انجام نشده', fulfilled: 'انجام شده',
};
const statusTones: Readonly<Record<OrderStatus, OrderResultTone>> = {
  'pending-payment': 'pending', processing: 'neutral', completed: 'success',
  cancelled: 'neutral', failed: 'failure', refunded: 'neutral',
};

export function renderOrderStatus(status: OrderStatus): string {
  return `<span class="inline-block rounded-full px-3 py-1 text-xs font-medium leading-6 ${orderToneClasses[statusTones[status]]}">${escapeHtml(orderStatusLabels[status])}</span>`;
}
