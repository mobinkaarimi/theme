export interface ShippingMethod {
  readonly id: string;
  readonly label: string;
  readonly description: string;
  readonly cost: number;
}

export interface PaymentMethod {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

export interface CheckoutConfig {
  readonly shippingMethods: readonly ShippingMethod[];
  readonly paymentMethods: readonly PaymentMethod[];
  readonly defaultShippingId: string;
  readonly defaultPaymentId: string;
  /** Fixed mock amount only; no coupon or discount rules. */
  readonly discount: number;
}

export interface CheckoutTotals {
  readonly subtotal: number;
  readonly shipping: number;
  readonly discount: number;
  readonly total: number;
}
