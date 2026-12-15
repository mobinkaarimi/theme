import type { Product } from '../../types/product.ts';
import type { PriceBounds, ProductFilterState, ProductListingItem } from '../../types/product-listing.ts';

export function getProductListingItem(product: Product): ProductListingItem {
  return {
    id: product.id,
    categoryIds: product.categories.map((category) => category.id),
    price: product.price,
    brand: product.brand,
    material: product.material,
    colors: product.colors,
    salesCount: product.salesCount,
  };
}

export function getPriceBounds(products: readonly ProductListingItem[]): PriceBounds {
  if (products.length === 0) return { min: 0, max: 0, step: 1 };

  const prices = products.map((product) => product.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  // Use the catalog's own price increments; every product price stays selectable.
  const step = prices.reduce((divisor, price) => {
    let remainder = price - min;
    while (remainder !== 0) [divisor, remainder] = [remainder, divisor % remainder];
    return divisor;
  }, 0) || 1;

  return { min, max, step };
}

export function createDefaultFilterState(bounds: PriceBounds): ProductFilterState {
  return {
    category: '',
    colors: [],
    brands: [],
    materials: [],
    minPrice: bounds.min,
    maxPrice: bounds.max,
    sort: 'price',
  };
}

export function filterAndSortProducts<T extends ProductListingItem>(
  products: readonly T[], state: ProductFilterState,
): T[] {
  return products.filter((product) => (
    (!state.category || product.categoryIds.includes(state.category))
    && product.price >= state.minPrice && product.price <= state.maxPrice
    && (!state.colors.length || state.colors.some((color) => product.colors.includes(color)))
    && (!state.brands.length || state.brands.includes(product.brand))
    && (!state.materials.length || state.materials.includes(product.material))
  )).sort((first, second) => {
    const difference = state.sort === 'popularity'
      ? second.salesCount - first.salesCount
      : first.price - second.price;
    return difference || first.id - second.id;
  });
}
