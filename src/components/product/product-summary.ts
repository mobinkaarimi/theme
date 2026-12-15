import { productAttributes } from '../../data/product-attributes.ts';
import { getPurchaseLimit } from '../../features/product-detail/variations.ts';
import { renderPurchaseControl } from '../cart/purchase-control.ts';
import { escapeHtml } from '../common/html.ts';
import { renderProductPrice } from './product-price.ts';
import { renderProductOptions } from './product-options.ts';
import type { Product } from '../../types/product.ts';
import type { ImageAsset } from '../../types/image.ts';

function renderAttributes(product: Product): string {
  return (['brand', 'material', 'color'] as const).map((id) => {
    if (product.type === 'variable' && product.attributes.some((attribute) => attribute.id === id)) return '';
    const definition = productAttributes[id];
    const ids = id === 'color' ? product.colors : [product[id]];
    const labels = definition.values.filter((value) => ids.includes(value.id)).map((value) => value.label);
    return labels.length ? `<div class="flex items-baseline gap-2">
      <dt class="text-sm text-card-muted">${escapeHtml(definition.label)}</dt>
      <dd class="font-medium">${escapeHtml(labels.join('، '))}</dd>
    </div>` : '';
  }).join('');
}

function renderAvailability(product: Product): string {
  if (product.type === 'variable') {
    const choices = product.attributes.map(({ label }) => label).join(' و ');
    return `<p id="product-${product.id}-options-status" class="product-stock" role="status" data-variation-status data-state="missing">${escapeHtml(choices)} را انتخاب کنید.</p>`;
  }
  const available = getPurchaseLimit(product) > 0;
  return `<p class="product-stock" data-state="${available ? 'available' : 'unavailable'}">${available ? 'موجود در انبار' : 'ناموجود'}</p>`;
}

export function renderProductSummary(product: Product, galleryImages: readonly ImageAsset[]): string {
  return `<div class="product-summary flex min-w-0 flex-col text-start">
    <header>
      <h1 id="product-${product.id}-title" class="break-words font-semibold">${escapeHtml(product.title)}</h1>
      <p class="mt-3 text-sm font-medium leading-6 text-card-accent">
        ${product.categories.map(({ href, label }) => href
          ? `<a href="${escapeHtml(href)}" class="focus-visible:underline">${escapeHtml(label)}</a>`
          : escapeHtml(label)).join('، ')}
      </p>
      <p class="product-summary__text mt-2 text-base leading-8 text-card-muted">${escapeHtml(product.description)}</p>
    </header>
    <dl class="product-meta flex flex-wrap gap-y-2 text-sm leading-6 empty:hidden">${renderAttributes(product)}</dl>
    ${product.type === 'variable' ? renderProductOptions(product, galleryImages) : ''}
    <div class="product-buy-slot">
      <span class="product-buy-anchor" aria-hidden="true"></span>
      <div class="product-buy">
        <div class="product-buy__row">
          <div class="min-w-0">
            <p class="price-slot" data-variation-price aria-live="polite" aria-atomic="true">${renderProductPrice(product)}</p>
            ${renderAvailability(product)}
          </div>
          ${renderPurchaseControl(product.title)}
        </div>
        <p class="mt-3 text-sm leading-6 text-status-failure empty:hidden" role="alert" data-cart-error></p>
        <noscript>برای خرید جاوااسکریپت را فعال کنید.</noscript>
      </div>
    </div>
  </div>`;
}
