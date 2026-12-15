import type { MockOrder } from '../../types/order.ts';

/** UI eligibility only, not payment authorization or a real retry operation. */
export function canRetryMockPayment(order: Pick<MockOrder, 'orderStatus' | 'paymentStatus' | 'fulfillmentStatus'>): boolean {
  return ['pending-payment', 'failed'].includes(order.orderStatus)
    && ['unpaid', 'failed', 'cancelled'].includes(order.paymentStatus)
    && order.fulfillmentStatus === 'unfulfilled';
}
