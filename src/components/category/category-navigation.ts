import { escapeHtml } from '../common/html.ts';
import { renderShopHeading } from '../layout/shop-layout.ts';
import type { Category } from '../../types/category.ts';

export function renderCategoryNavigation(categories: readonly Category[]): string {
  return `<nav class="category-navigation" aria-labelledby="shop-categories-heading">
    ${renderShopHeading('categories', 'دسته‌بندی‌ها')}
    <div id="shop-categories-panel" class="shop-panel">
      <div class="shop-options lg:contents">
        <a href="%BASE_URL%products/" class="block snap-start text-sm text-card-accent max-lg:px-3 max-lg:py-2.5 max-lg:leading-6 max-lg:focus-visible:-outline-offset-2 lg:mb-3 lg:inline-block" data-shop-category="" aria-current="true">همهٔ محصولات</a>
        <div class="lg:overflow-clip lg:rounded-2xl lg:bg-shop-panel lg:p-2">
          <ul class="text-sm leading-6 text-card-accent lg:max-h-66 lg:overflow-y-auto lg:motion-safe:snap-y">
            ${categories.map((category) => `<li class="snap-start">
              <a href="${escapeHtml(category.href ?? '#')}" class="category-navigation__link relative block rounded-lg px-3 py-2.5 focus-visible:-outline-offset-2" data-shop-category="${escapeHtml(category.id)}">${escapeHtml(category.label)}</a>
            </li>`).join('\n')}
          </ul>
        </div>
      </div>
    </div>
  </nav>`;
}
