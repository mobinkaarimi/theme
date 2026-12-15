import type { ImageAsset } from './image.ts';
import type { CheckoutTotals, PaymentMethod, ShippingMethod } from './checkout.ts';

export type OrderResultStatus = 'success' | 'failed' | 'cancelled' | 'pending' | 'order-cancelled';
export type OrderPaymentStatus = 'paid' | 'failed' | 'cancelled' | 'pending' | 'unpaid' | 'refunded';
export type OrderFulfillmentStatus = 'unfulfilled' | 'fulfilled';
export type OrderStatus = 'pending-payment' | 'processing' | 'completed' | 'cancelled' | 'failed' | 'refunded';

export interface OrderRecipientSnapshot {
  readonly name: string;
  readonly phone: string;
  readonly province: string;
  readonly city: string;
  readonly address: string;
  readonly building: string;
  readonly postalCode: string;
}

export interface OrderTrackingSnapshot {
  readonly carrier: string;
  readonly number: string;
  readonly status: string;
}

export interface OrderItemSnapshot {
  readonly productId: number;
  readonly title: string;
  readonly url: string;
  readonly image: ImageAsset;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly lineTotal: number;
}

export interface MockOrder {
  readonly id: number;
  readonly number: string;
  readonly url: string;
  readonly customerId: number;
  readonly placedAt: string;
  readonly paymentStatus: OrderPaymentStatus;
  readonly fulfillmentStatus: OrderFulfillmentStatus;
  readonly orderStatus: OrderStatus;
  readonly items: readonly OrderItemSnapshot[];
  readonly shipping: Readonly<Pick<ShippingMethod, 'id' | 'label' | 'cost'>>;
  readonly paymentMethod: Readonly<Pick<PaymentMethod, 'id' | 'label'>>;
  readonly totals: CheckoutTotals;
  readonly recipient: OrderRecipientSnapshot;
  readonly tracking?: OrderTrackingSnapshot;
}

export type OrderResultTone = 'success' | 'failure' | 'pending' | 'neutral';
export type OrderResultIcon = 'check' | 'cross' | 'clock' | 'ban' | 'box-cancelled';

export interface OrderResultConfig {
  readonly heading: string;
  readonly message: string;
  readonly tone: OrderResultTone;
  readonly icon: OrderResultIcon;
  readonly showSummary: boolean;
  readonly action: { readonly label: string; readonly target: 'order-details' | 'retry-payment' | 'cart' };
}
