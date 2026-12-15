import { renderShopLayout } from '../components/layout/shop-layout.ts';
import { renderCategoryNavigation } from '../components/category/category-navigation.ts';
import { renderProductFilters } from '../components/product/product-filters.ts';
import { renderProductSortBar } from '../components/product/product-sort-bar.ts';
import { renderProductGrid } from '../components/product/product-grid.ts';
import { renderArticleGrid } from '../components/article/article-grid.ts';
import { formatPersianNumber } from '../components/common/format.ts';
import { categories } from '../data/categories.ts';
import { shopArticles, shopAttributes, shopPriceBounds, shopProducts } from '../data/shop.ts';

export function renderProductsPage(): string {
  return `<h1 class="sr-only">محصولات سکرت هوم</h1>
    ${renderShopLayout({
      sidebar: `${renderCategoryNavigation(categories)}${renderProductFilters(shopAttributes, shopPriceBounds)}`,
      content: `${renderProductSortBar()}
        <noscript><p class="mt-4 rounded-card bg-header p-4 text-sm leading-7">فیلتر و مرتب‌سازی در این پیش‌نمایش به جاوااسکریپت نیاز دارد؛ همهٔ محصولات در ادامه نمایش داده می‌شوند.</p></noscript>
        <section class="pt-10" aria-labelledby="shop-products-heading">
          <h2 id="shop-products-heading" class="sr-only">فهرست محصولات</h2>
          <p class="sr-only" role="status" aria-live="polite" aria-atomic="true" data-result-count>${formatPersianNumber(shopProducts.length)} محصول</p>
          ${renderProductGrid(shopProducts)}
          <div class="rounded-card bg-header px-4 py-10 text-center" data-empty-results hidden>
            <p class="text-base leading-7">محصولی با فیلترهای انتخاب‌شده یافت نشد.</p>
            <button type="button" class="card-action mt-4 rounded-md bg-ink px-4 py-2 text-sm text-white" data-reset-filters>پاک کردن فیلترها</button>
          </div>
        </section>
        ${renderArticleGrid(shopArticles)}`,
    })}`;
}
