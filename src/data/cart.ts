import { products } from './products.ts';
import { cartItemId } from '../features/cart/items.ts';
import { getPurchasableVariations, getPurchaseLimit } from '../features/product-detail/variations.ts';
import type { CartProduct } from '../types/cart.ts';
import type { ProductVariation } from '../types/product.ts';

// Build the compact cart projection once. Prices and limits never come from storage.
export const cartCatalog: readonly (CartProduct & { limit: number })[] = products.flatMap((product) => {
  const offers: readonly (ProductVariation | undefined)[] = product.type === 'variable'
    ? getPurchasableVariations(product) : [undefined];
  return offers.map((variation) => ({
    id: cartItemId(product.id, variation?.id),
    title: product.title,
    options: product.type === 'variable' && variation ? product.attributes.map(({ id, label, values }) =>
      `${label}: ${values.find((value) => value.id === variation.options[id])?.label}`).join('، ') : '',
    url: variation ? `${product.url}?variation=${variation.id}` : product.url,
    image: variation?.image ?? product.image,
    unitPrice: (variation ?? product).price,
    limit: getPurchaseLimit(variation ?? product),
  })).filter(({ limit }) => limit > 0);
});

export const cartLimits = Object.fromEntries(cartCatalog.map(({ id, limit }) => [id, limit]));
