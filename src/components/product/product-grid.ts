import { escapeHtml } from '../common/html.ts';
import { renderProductCard } from './product-card.ts';
import { getProductListingItem } from '../../features/product-listing/filtering.ts';
import type { Product } from '../../types/product.ts';

export function renderProductGrid(products: readonly Product[]): string {
  return `<ul class="catalog-grid grid grid-cols-1 gap-x-6 gap-y-10" aria-label="محصولات" data-product-grid>
    ${products.map((product) => {
      const item = getProductListingItem(product);
      return `<li class="min-w-0 [&>article]:h-full" data-product-entry data-id="${item.id}"
        data-categories="${escapeHtml(item.categoryIds.join(','))}" data-price="${item.price}"
        data-brand="${escapeHtml(item.brand)}" data-material="${escapeHtml(item.material)}"
        data-colors="${escapeHtml(item.colors.join(','))}" data-sales="${item.salesCount}">
        ${renderProductCard(product)}
      </li>`;
    }).join('\n')}
  </ul>`;
}
