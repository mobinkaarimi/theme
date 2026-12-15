import { formatToman } from '../common/format.ts';
import type { PriceBounds } from '../../types/product-listing.ts';

export function renderPriceRangeFilter(bounds: PriceBounds): string {
  return `<fieldset id="catalog-price-range" class="price-range mb-2 min-w-0 rounded-xl bg-header py-2" data-price-range>
    <legend class="sr-only">بازهٔ قیمت</legend>
    <div class="price-range__controls">
      <div class="price-range__track" aria-hidden="true"></div>
      <label for="shop-min-price" class="sr-only">حداقل قیمت به تومان</label>
      <input id="shop-min-price" name="min_price" type="range" dir="rtl" min="${bounds.min}" max="${bounds.max}" step="${bounds.step}" value="${bounds.min}" class="price-range__input" data-min-price aria-valuetext="${formatToman(bounds.min)}" />
      <label for="shop-max-price" class="sr-only">حداکثر قیمت به تومان</label>
      <input id="shop-max-price" name="max_price" type="range" dir="rtl" min="${bounds.min}" max="${bounds.max}" step="${bounds.step}" value="${bounds.max}" class="price-range__input" data-max-price aria-valuetext="${formatToman(bounds.max)}" />
    </div>
    <div class="flex flex-wrap justify-between gap-x-2 gap-y-1 px-3 pb-1 text-xs leading-5 text-card-accent">
      <output for="shop-min-price" data-min-price-label aria-live="off">${formatToman(bounds.min)}</output>
      <output for="shop-max-price" data-max-price-label aria-live="off">${formatToman(bounds.max)}</output>
    </div>
  </fieldset>`;
}
