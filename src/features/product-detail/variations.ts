import type { ProductOffer, ProductVariation, ProductVariationAttribute, VariationSelection } from '../../types/product.ts';
import type { VariationAttributeId } from '../../types/product-attribute.ts';

export interface VariationPreviewRecord extends Omit<ProductVariation, 'image'> {
  readonly imageIndex?: number;
}

/** Only this product's preview choices are exposed, not the catalog or stock rules. */
export interface VariationPreviewConfig {
  readonly attributes: readonly ProductVariationAttribute[];
  readonly variations: readonly VariationPreviewRecord[];
}

type VariationResolution =
  | { readonly state: 'missing'; readonly missing: readonly VariationAttributeId[] }
  | { readonly state: 'invalid' }
  | { readonly state: 'unavailable'; readonly variation?: ProductVariation }
  | { readonly state: 'available'; readonly variation: ProductVariation };

/** Exact, explicit selections only; no defaults, wildcard matching or stock engine. */
export function resolveVariation(
  attributes: readonly ProductVariationAttribute[], variations: readonly ProductVariation[], selection: VariationSelection,
): VariationResolution {
  for (const [id, value] of Object.entries(selection)) {
    const attribute = attributes.find((candidate) => candidate.id === id);
    if (!attribute || !attribute.values.some((option) => option.id === value)) return { state: 'invalid' };
  }
  const missing = attributes.filter((attribute) => !selection[attribute.id]).map((attribute) => attribute.id);
  if (missing.length) return { state: 'missing', missing };
  const matches = variations.filter((variation) => attributes.every((attribute) => variation.options[attribute.id] === selection[attribute.id]));
  // An absent combination is unavailable; ambiguous data is never purchasable.
  if (!matches.length) return { state: 'unavailable' };
  const variation = matches[0];
  if (matches.length !== 1 || !variation) return { state: 'invalid' };
  return variation.available && getPurchaseLimit(variation) > 0 ? { state: 'available', variation } : { state: 'unavailable', variation };
}

export function getPurchaseLimit(offer: ProductOffer): number {
  if (offer.available === false || !Number.isSafeInteger(offer.price) || offer.price < 0) return 0;
  const limit = Math.min(offer.stock ?? Infinity, offer.maxQuantity ?? Infinity, Number.MAX_SAFE_INTEGER);
  return Number.isSafeInteger(limit) && limit > 0 ? limit : 0;
}

export function getPurchasableVariations({ attributes, variations }: VariationPreviewConfig): readonly ProductVariation[] {
  return variations.filter((variation) =>
    resolveVariation(attributes, variations, variation.options).state === 'available');
}

export function getMinimumVariation(product: VariationPreviewConfig): ProductVariation | undefined {
  return getPurchasableVariations(product).reduce<ProductVariation | undefined>(
    (lowest, offer) => !lowest || offer.price < lowest.price ? offer : lowest, undefined,
  );
}
