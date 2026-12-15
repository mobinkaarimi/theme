import type { OrderResultConfig, OrderResultStatus } from '../types/order.ts';

// Presentation only. These routes/status messages are not evidence of payment.
export const orderResultStatuses: Readonly<Record<OrderResultStatus, OrderResultConfig>> = {
  success: {
    heading: 'پرداخت شما با موفقیت انجام شد',
    message: 'در این سناریوی نمونه، پرداخت موفق است. آماده‌سازی و ارسال سفارش هنوز انجام نشده است.',
    tone: 'success', icon: 'check', showSummary: true,
    action: { label: 'مشاهده جزئیات سفارش', target: 'order-details' },
  },
  failed: {
    heading: 'پرداخت ناموفق بود',
    message: 'این تلاش نمونه برای پرداخت موفق نبوده است. می‌توانید به مرحلهٔ پرداخت برگردید و دوباره تلاش کنید.',
    tone: 'failure', icon: 'cross', showSummary: false,
    action: { label: 'تلاش دوباره برای پرداخت', target: 'retry-payment' },
  },
  cancelled: {
    heading: 'پرداخت لغو شد',
    message: 'فرآیند پرداخت کامل نشده است. خود سفارش نمونه لغو نشده و امکان بازگشت به مرحلهٔ پرداخت وجود دارد.',
    tone: 'neutral', icon: 'ban', showSummary: false,
    action: { label: 'بازگشت به پرداخت', target: 'retry-payment' },
  },
  pending: {
    heading: 'در انتظار تأیید پرداخت',
    message: 'نتیجهٔ پرداخت هنوز مشخص نیست. تا زمان تأیید وضعیت، پرداخت را تکرار نکنید.',
    tone: 'pending', icon: 'clock', showSummary: true,
    action: { label: 'مشاهده جزئیات سفارش', target: 'order-details' },
  },
  'order-cancelled': {
    heading: 'سفارش لغو شده است',
    message: 'خود سفارش نمونه لغو شده است و پرداخت دوبارهٔ همین سفارش در دسترس نیست. این وضعیت با لغو یک تلاش پرداخت تفاوت دارد؛ برای خرید تازه می‌توانید به سبد نمونه برگردید.',
    tone: 'neutral', icon: 'box-cancelled', showSummary: false,
    action: { label: 'مشاهده سبد نمونه', target: 'cart' },
  },
};
