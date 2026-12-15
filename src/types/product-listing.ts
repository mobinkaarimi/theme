export type ProductSortOrder = 'price' | 'popularity';

/** Only this small projection of each product is exposed to mock browser filtering. */
export interface ProductListingItem {
  readonly id: number;
  readonly categoryIds: readonly string[];
  readonly price: number;
  readonly brand: string;
  readonly material: string;
  readonly colors: readonly string[];
  readonly salesCount: number;
}

export interface PriceBounds {
  readonly min: number;
  readonly max: number;
  readonly step: number;
}

export interface ProductFilterState {
  readonly category: string;
  readonly colors: readonly string[];
  readonly brands: readonly string[];
  readonly materials: readonly string[];
  readonly minPrice: number;
  readonly maxPrice: number;
  readonly sort: ProductSortOrder;
}
