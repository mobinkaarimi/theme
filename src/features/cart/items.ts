import type { CartItem, CartProduct, CartQuantities } from '../../types/cart.ts';

export function cartItemId(productId: number, variationId?: number): string {
  return variationId === undefined ? String(productId) : `${productId}:${variationId}`;
}

export function readCartCatalog(element: HTMLElement): (quantities: CartQuantities) => CartItem[] {
  const products: CartProduct[] = JSON.parse(element.dataset.cartCatalog ?? '[]');
  const catalog = new Map(products.map((product) => [product.id, product]));
  return (quantities) => Object.entries(quantities).flatMap(([id, quantity]) => {
    const product = catalog.get(id);
    return product ? [{ ...product, quantity }] : [];
  });
}
