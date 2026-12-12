import { renderCategoryCard } from './category-card.ts';
import { renderSectionHeading } from '../common/section-heading.ts';
import type { Category } from '../../types/category.ts';

const initiallyVisibleCount = 10;

export function renderCategorySection(categories: readonly Category[]): string {
  const visible = categories.slice(0, initiallyVisibleCount);
  const extra = categories.slice(initiallyVisibleCount);

  return `<section class="relative mb-12 bg-ink text-header" aria-labelledby="categories-heading">
    <div class="mx-auto max-w-wide">
    <div class="container pb-18 pt-16">
      ${renderSectionHeading('دسته‌بندی‌ها', 'categories-heading')}
      <ul class="grid grid-cols-5 gap-x-8 gap-y-8">
        ${visible.map(renderCategoryCard).join('\n')}
      </ul>
      ${extra.length > 0 ? `<details class="category-disclosure" data-category-disclosure>
        <summary class="edge-tab category-toggle" aria-controls="extra-categories">
          <span class="sr-only category-label--expand">نمایش سایر دسته‌ها</span>
          <span class="sr-only category-label--collapse">بستن سایر دسته‌ها</span>
          <img src="%BASE_URL%assets/svg/arrow-style.svg" width="24" height="12" alt="" class="category-toggle-arrow" />
        </summary>
        <div id="extra-categories" data-category-extra>
          <ul class="grid grid-cols-5 gap-x-8 gap-y-8 pt-8">
            ${extra.map(renderCategoryCard).join('\n')}
          </ul>
        </div>
      </details>` : ''}
    </div>
    </div>
  </section>`;
}
