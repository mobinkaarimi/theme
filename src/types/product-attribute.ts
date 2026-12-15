export type ProductAttribute = 'color' | 'brand' | 'material';

export interface ProductAttributeOption {
  readonly id: string;
  readonly label: string;
  /** Optional swatch color; the Persian label always remains visible. */
  readonly swatch?: string;
}

export interface ProductAttributeDefinition {
  readonly label: string;
  readonly values: readonly ProductAttributeOption[];
}

export type ProductAttributeDefinitions = Readonly<Record<ProductAttribute, ProductAttributeDefinition>>;

export type VariationAttributeId = 'color' | 'size';
