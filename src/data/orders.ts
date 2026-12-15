import { checkoutConfig } from './checkout.ts';
import { products } from './products.ts';
import { calculatePreviewTotal } from '../features/cart/preview-total.ts';
import { calculateCheckoutTotals } from '../features/checkout/preview-total.ts';
import type { MockOrder, OrderItemSnapshot, OrderRecipientSnapshot, OrderResultStatus } from '../types/order.ts';

const shipping = checkoutConfig.shippingMethods.find((method) => method.id === checkoutConfig.defaultShippingId);
const payment = checkoutConfig.paymentMethods.find((method) => method.id === checkoutConfig.defaultPaymentId);
if (!shipping || !payment) throw new Error('Mock order default shipping/payment method is missing.');

// Build-time snapshots reference canonical products. They are regenerated on the
// next build, not persisted historical orders and never derived from customer input.
const items: readonly OrderItemSnapshot[] = products.filter(({ id }) => id === 1 || id === 4).map((product) => ({
  productId: product.id,
  title: product.title,
  url: product.url,
  image: { ...product.image },
  quantity: 1,
  unitPrice: product.price,
  lineTotal: product.price,
}));
const subtotal = calculatePreviewTotal(items);
// Clearly fictional contact/address values, independent of login/checkout input.
const recipient: OrderRecipientSnapshot = {
  name: 'گیرندهٔ آزمایشی', phone: '۰۹۱۲•••۰۰۰۰', province: 'تهران', city: 'تهران',
  address: 'خیابان فرضی، کوچهٔ نمونه', building: 'پلاک ۱۰، واحد ۲', postalCode: '۰۰۰۰۰۰۰۰۰۰',
};
const snapshot = {
  customerId: 1,
  items,
  shipping: { id: shipping.id, label: shipping.label, cost: shipping.cost },
  paymentMethod: { id: payment.id, label: payment.label },
  totals: calculateCheckoutTotals(subtotal, shipping.cost, checkoutConfig.discount),
  fulfillmentStatus: 'unfulfilled',
  recipient,
} as const;

function historicalItem(productId: number, title: string, quantity: number, unitPrice: number): OrderItemSnapshot {
  const product = products.find((candidate) => candidate.id === productId);
  if (!product) throw new Error(`Unknown historical order product: ${productId}`);
  // Only media/navigation use the current catalog. Historical title and price
  // are explicit order snapshots, not live product pricing.
  return { productId, title, quantity, unitPrice, lineTotal: quantity * unitPrice, url: product.url, image: { ...product.image } };
}

const completedItems = [
  historicalItem(1, 'صافی سه سایز شنگیا', 2, 420_000),
  historicalItem(4, 'سینی استیل مستطیلی دو عددی', 1, 440_000),
];
const refundedItems = [historicalItem(2, 'نمکدان شیشه‌ای', 1, 1_200_000)];
const historicalShipping = { id: 'standard', label: 'ارسال استاندارد', cost: 55_000 };

const orderRecords: readonly Omit<MockOrder, 'url'>[] = [
  { ...snapshot, id: 1001, number: 'SH-1001', placedAt: '2026-12-14', paymentStatus: 'paid', orderStatus: 'processing' },
  { ...snapshot, id: 1002, number: 'SH-1002', placedAt: '2026-12-13', paymentStatus: 'failed', orderStatus: 'failed' },
  { ...snapshot, id: 1003, number: 'SH-1003', placedAt: '2026-12-12', paymentStatus: 'cancelled', orderStatus: 'pending-payment' },
  { ...snapshot, id: 1004, number: 'SH-1004', placedAt: '2026-12-11', paymentStatus: 'pending', orderStatus: 'pending-payment' },
  { ...snapshot, id: 1005, number: 'SH-1005', placedAt: '2026-12-10', paymentStatus: 'unpaid', orderStatus: 'cancelled' },
  {
    id: 1006, number: 'SH-1006', customerId: 1, placedAt: '2026-11-28', paymentStatus: 'paid', orderStatus: 'completed', fulfillmentStatus: 'fulfilled',
    items: completedItems, recipient, shipping: historicalShipping,
    paymentMethod: { id: 'online-bank', label: 'پرداخت آنلاین بانکی' },
    totals: calculateCheckoutTotals(calculatePreviewTotal(completedItems), historicalShipping.cost, 50_000),
    tracking: { carrier: 'حمل‌کنندهٔ نمونه', number: 'DEMO-TRACK-1006', status: 'تحویل‌شده (نمونه)' },
  },
  {
    id: 1007, number: 'SH-1007', customerId: 1, placedAt: '2026-11-20', paymentStatus: 'refunded', orderStatus: 'refunded', fulfillmentStatus: 'fulfilled',
    items: refundedItems, recipient, shipping: historicalShipping,
    paymentMethod: { id: 'online-bank', label: 'پرداخت آنلاین بانکی' },
    totals: calculateCheckoutTotals(calculatePreviewTotal(refundedItems), historicalShipping.cost),
    tracking: { carrier: 'حمل‌کنندهٔ نمونه', number: 'DEMO-TRACK-1007', status: 'ارسال و تحویل پیش از وضعیت استرداد (نمونه)' },
  },
];

export const orders: readonly MockOrder[] = orderRecords.map((order) => ({
  ...order,
  url: `%BASE_URL%my-account/orders/${order.id}/`,
}));

function selectOrder(id: number): MockOrder {
  const order = orders.find((candidate) => candidate.id === id);
  if (!order) throw new Error(`Unknown result order: ${id}`);
  return order;
}

// Result routes reference the same canonical orders as the customer account.
export const mockOrders: Readonly<Record<OrderResultStatus, MockOrder>> = {
  success: selectOrder(1001), failed: selectOrder(1002), cancelled: selectOrder(1003),
  pending: selectOrder(1004), 'order-cancelled': selectOrder(1005),
};
