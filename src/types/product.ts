import type { Category } from './category.ts';
import type { ImageAsset } from './image.ts';
import type { ProductAttributeDefinition, VariationAttributeId } from './product-attribute.ts';

interface ProductBase {
  readonly id: number;
  readonly slug: string;
  readonly url: string;
  readonly title: string;
  readonly image: ImageAsset;
  /** Additional images; the primary image is always the first gallery item. */
  readonly gallery?: readonly ImageAsset[];
  readonly categories: readonly Pick<Category, 'id' | 'label' | 'href'>[];
  readonly description: string;
  readonly fullDescription: readonly string[];
  /** Toman; variable products derive this catalog/filter price from their minimum. */
  readonly price: number;
  readonly brand: string;
  readonly material: string;
  readonly colors: readonly string[];
  /** Static-preview popularity only; WooCommerce will supply real sales data. */
  readonly salesCount: number;
}

export interface ProductVariationAttribute extends ProductAttributeDefinition {
  readonly id: VariationAttributeId;
}

export type VariationSelection = Readonly<Partial<Record<VariationAttributeId, string>>>;

export interface ProductOffer {
  /** Current selling price in toman. Only a higher regular price indicates a sale. */
  readonly price: number;
  readonly regularPrice?: number;
  readonly available?: boolean;
  readonly stock?: number;
  readonly maxQuantity?: number;
}

export interface ProductVariation extends ProductOffer {
  readonly id: number;
  readonly options: VariationSelection;
  readonly available: boolean;
  readonly image?: ImageAsset;
}

export interface SimpleProduct extends ProductBase, ProductOffer {
  readonly type: 'simple';
}

export interface VariableProduct extends ProductBase {
  readonly type: 'variable';
  readonly attributes: readonly ProductVariationAttribute[];
  readonly variations: readonly ProductVariation[];
}

export type Product = SimpleProduct | VariableProduct;
