import type { CheckoutConfig } from '../types/checkout.ts';

// Sample fees, independent of the address. Native WooCommerce shipping/payment
// configuration and totals will replace this static-preview configuration.
export const checkoutConfig: CheckoutConfig = {
  shippingMethods: [
    { id: 'standard', label: 'ارسال استاندارد', description: 'ارسال معمولی به نشانی گیرنده', cost: 65_000 },
    { id: 'express', label: 'ارسال سریع', description: 'گزینهٔ ارسال با اولویت بیشتر', cost: 95_000 },
  ],
  paymentMethods: [
    { id: 'online-bank', label: 'پرداخت آنلاین بانکی', description: 'درگاه بانکی در این پیش‌نمایش فعال نیست.' },
  ],
  defaultShippingId: 'standard',
  defaultPaymentId: 'online-bank',
  discount: 0,
};
