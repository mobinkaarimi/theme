import type { ImageAsset } from './image.ts';

export interface CartProduct {
  readonly id: string;
  readonly title: string;
  readonly options: string;
  readonly url: string;
  readonly image: ImageAsset;
  readonly unitPrice: number;
}

export interface CartItem extends CartProduct {
  readonly quantity: number;
}

export type CartQuantities = Readonly<Record<string, number>>;
