import { escapeHtml } from '../common/html.ts';
import type { ProductSortOrder } from '../../types/product-listing.ts';

export function renderProductSortBar(selected: ProductSortOrder = 'price'): string {
  const options = [
    { value: 'price', label: 'ارزان‌ترین' },
    { value: 'popularity', label: 'پرفروش‌ترین' },
  ] as const;

  return `<fieldset disabled class="min-w-0 rounded-2xl bg-header px-5 py-2" data-listing-controls>
    <legend class="sr-only">مرتب‌سازی محصولات</legend>
    <div class="flex flex-wrap items-center gap-x-3 gap-y-2 text-base leading-6">
      <span class="me-3">مرتب‌سازی:</span>
      ${options.map((option) => `<button type="button" class="shop-sort-option rounded-full bg-white px-3 py-1" data-sort-order="${option.value}" aria-pressed="${selected === option.value}">${escapeHtml(option.label)}</button>`).join('\n')}
    </div>
  </fieldset>`;
}
