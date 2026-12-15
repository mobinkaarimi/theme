interface ShopLayoutOptions {
  readonly sidebar: string;
  readonly content: string;
}

export function renderShopHeading(section: 'categories' | 'filters', title: string): string {
  return `<h2 id="shop-${section}-heading" class="shop-heading text-lg font-semibold lg:mb-3">
    <span class="hidden lg:inline">${title}</span>
    <button type="button" class="shop-trigger lg:hidden" aria-expanded="false" aria-controls="shop-${section}-panel">
      ${title}<span class="edge-tab" aria-hidden="true"></span>
    </button>
  </h2>`;
}

// Both fragments come from trusted renderers, ready to become native template parts.
export function renderShopLayout({ sidebar, content }: ShopLayoutOptions): string {
  return `<div class="shop-layout mx-auto grid w-full max-w-wide gap-6 pb-12 lg:mt-2 lg:w-[calc(100%_-_2rem)]" data-product-listing>
    <aside class="shop-sidebar min-w-0 self-start lg:rounded-card lg:bg-header lg:p-4" aria-label="دسته‌بندی و فیلتر محصولات">${sidebar}</aside>
    <div class="catalog-content min-w-0 max-lg:mx-4">${content}</div>
  </div>`;
}
