import { products } from './products.ts';
import { articles } from './articles.ts';
import { productAttributes } from './product-attributes.ts';
import { createDefaultFilterState, filterAndSortProducts, getPriceBounds, getProductListingItem } from '../features/product-listing/filtering.ts';
import type { ProductAttribute, ProductAttributeDefinitions } from '../types/product-attribute.ts';

const listingItems = products.map(getProductListingItem);
export const shopPriceBounds = getPriceBounds(listingItems);

// Render the same cheapest-first order that the browser uses, including without JS.
const initialItems = filterAndSortProducts(listingItems, createDefaultFilterState(shopPriceBounds));
const productsById = new Map(products.map((product) => [product.id, product]));
export const shopProducts = initialItems.map((item) => {
  const product = productsById.get(item.id);
  if (!product) throw new Error(`Unknown shop product: ${item.id}`);
  return product;
});

function availableAttribute(attribute: ProductAttribute) {
  const ids = new Set(products.flatMap((product) => (
    attribute === 'color' ? product.colors : [product[attribute]]
  )));
  const definition = productAttributes[attribute];
  for (const id of ids) {
    if (!definition.values.some((option) => option.id === id)) {
      throw new Error(`Unknown product ${attribute}: ${id}`);
    }
  }
  return { ...definition, values: definition.values.filter((option) => ids.has(option.id)) };
}

export const shopAttributes: ProductAttributeDefinitions = {
  color: availableAttribute('color'),
  brand: availableAttribute('brand'),
  material: availableAttribute('material'),
};

// Editorial selection is independent of every catalog filter and ordering choice.
export const shopArticles = articles.slice(0, 4);
