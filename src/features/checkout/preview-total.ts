import type { CheckoutTotals } from '../../types/checkout.ts';

export function calculateCheckoutTotals(subtotal: number, shipping: number, discount = 0): CheckoutTotals {
  // A fixed mock discount cannot exceed the product subtotal. No coupon engine.
  const appliedDiscount = Math.min(subtotal, Math.max(0, discount));
  return { subtotal, shipping, discount: appliedDiscount, total: subtotal + shipping - appliedDiscount };
}
