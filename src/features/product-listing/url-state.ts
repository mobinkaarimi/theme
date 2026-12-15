import { createDefaultFilterState } from './filtering.ts';
import type { PriceBounds, ProductFilterState } from '../../types/product-listing.ts';

export interface AvailableFilterValues {
  readonly categories: readonly string[];
  readonly colors: readonly string[];
  readonly brands: readonly string[];
  readonly materials: readonly string[];
}

export function readFilterState(
  parameters: URLSearchParams, bounds: PriceBounds, available: AvailableFilterValues,
): ProductFilterState {
  const defaults = createDefaultFilterState(bounds);
  const selectedValues = (key: string, values: readonly string[]): string[] => (
    [...new Set(parameters.getAll(key).flatMap((value) => value.split(',')))].filter((value) => values.includes(value))
  );
  const priceValue = (key: string, fallback: number): number => {
    const raw = parameters.get(key);
    const value = raw?.trim() ? Number(raw) : NaN;
    if (!Number.isFinite(value)) return fallback;
    const snapped = bounds.min + Math.round((value - bounds.min) / bounds.step) * bounds.step;
    return Math.max(bounds.min, Math.min(bounds.max, snapped));
  };
  const category = parameters.get('category') ?? '';
  const minPrice = priceValue('min_price', bounds.min);
  const maxPrice = priceValue('max_price', bounds.max);

  return {
    ...defaults,
    category: available.categories.includes(category) ? category : '',
    colors: selectedValues('color', available.colors),
    brands: selectedValues('brand', available.brands),
    materials: selectedValues('material', available.materials),
    minPrice: Math.min(minPrice, maxPrice),
    maxPrice: Math.max(minPrice, maxPrice),
    sort: parameters.get('orderby') === 'popularity' ? 'popularity' : 'price',
  };
}

export function writeFilterState(url: URL, state: ProductFilterState, bounds: PriceBounds): URL {
  const next = new URL(url);
  const parameters = next.searchParams;
  for (const key of ['category', 'color', 'brand', 'material', 'min_price', 'max_price', 'orderby']) {
    parameters.delete(key);
  }
  if (state.category) parameters.set('category', state.category);
  for (const value of [...state.colors].sort()) parameters.append('color', value);
  for (const value of [...state.brands].sort()) parameters.append('brand', value);
  for (const value of [...state.materials].sort()) parameters.append('material', value);
  if (state.minPrice !== bounds.min) parameters.set('min_price', String(state.minPrice));
  if (state.maxPrice !== bounds.max) parameters.set('max_price', String(state.maxPrice));
  if (state.sort !== 'price') parameters.set('orderby', state.sort);
  return next;
}
