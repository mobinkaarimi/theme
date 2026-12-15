import { escapeHtml } from '../common/html.ts';
import { renderShopHeading } from '../layout/shop-layout.ts';
import { renderPriceRangeFilter } from './price-range-filter.ts';
import type { ProductAttribute, ProductAttributeDefinitions } from '../../types/product-attribute.ts';
import type { PriceBounds } from '../../types/product-listing.ts';

function renderFilterGroup(label: string, content: string): string {
  return `<details class="shop-filter-group">
    <summary class="flex min-h-11 cursor-pointer touch-manipulation list-none items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium leading-6">
      ${escapeHtml(label)}
    </summary>
    ${content}
  </details>`;
}

export function renderProductFilters(attributes: ProductAttributeDefinitions, bounds: PriceBounds): string {
  const groups: readonly ProductAttribute[] = ['color', 'brand', 'material'];

  return `<section class="lg:mt-6" aria-labelledby="shop-filters-heading">
    ${renderShopHeading('filters', 'فیلترها')}
    <div id="shop-filters-panel" class="shop-panel">
    <form data-product-filters>
      <fieldset disabled class="min-w-0 bg-shop-panel p-2 lg:rounded-2xl" data-listing-controls>
        <legend class="sr-only">انتخاب فیلترهای محصول</legend>
        ${renderFilterGroup('قیمت', renderPriceRangeFilter(bounds))}
        ${groups.map((attribute) => renderFilterGroup(attributes[attribute].label, `
          <div class="shop-options mb-2 grid rounded-xl bg-header px-3 lg:py-1">
            ${attributes[attribute].values.map((option) => `<label class="flex min-h-11 cursor-pointer items-center gap-2 text-sm leading-6">
              <input type="checkbox" name="${attribute}" value="${escapeHtml(option.id)}" class="size-4 accent-card-accent" data-attribute="${attribute}" />
              <span>${escapeHtml(option.label)}</span>
            </label>`).join('\n')}
          </div>`)).join('\n')}
        <button type="button" class="min-h-11 px-3 text-sm text-card-accent underline underline-offset-4" data-reset-filters data-sidebar-reset hidden>پاک کردن فیلترها</button>
      </fieldset>
    </form>
    </div>
  </section>`;
}
