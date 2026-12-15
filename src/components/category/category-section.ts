import { renderCategoryCard } from './category-card.ts';
import { renderSectionHeading } from '../common/section-heading.ts';
import type { Category } from '../../types/category.ts';

const desktopCount = 10;
const mobileCount = 6;
const grid = 'grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-5 md:gap-6 lg:gap-8';

export function renderCategorySection(categories: readonly Category[]): string {
  const visible = categories.slice(0, desktopCount);
  const extra = categories.slice(desktopCount);

  return `<section class="category-section relative bg-ink text-header" aria-labelledby="categories-heading">
    <div class="mx-auto max-w-wide">
    <div class="container pt-7 pb-8 md:py-10 lg:pt-16 lg:pb-18">
      ${renderSectionHeading('دسته‌بندی‌ها', 'categories-heading')}
      <ul class="${grid} pt-5 lg:pt-4" data-category-preview>
        ${visible.map((category, index) => renderCategoryCard(category, index >= mobileCount)).join('\n')}
      </ul>
      ${categories.length > mobileCount ? `<details class="category-disclosure${extra.length ? '' : ' md:hidden'}" data-category-disclosure>
        <summary class="edge-tab category-toggle" aria-controls="extra-categories">
          <span class="sr-only category-label--expand">نمایش سایر دسته‌ها</span>
          <span class="sr-only category-label--collapse">بستن سایر دسته‌ها</span>
          <img src="%BASE_URL%assets/svg/arrow-style.svg" width="24" height="12" alt="" class="category-toggle-arrow" />
        </summary>
        <div id="extra-categories" data-category-extra>
          <ul class="${grid} pt-5 md:pt-6 lg:pt-8">
            ${extra.map((category) => renderCategoryCard(category)).join('\n')}
          </ul>
        </div>
      </details>` : ''}
    </div>
    </div>
  </section>`;
}
