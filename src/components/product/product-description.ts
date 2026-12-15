import { escapeHtml } from '../common/html.ts';
import type { Product } from '../../types/product.ts';

export function renderProductDescription(product: Product): string {
  if (!product.fullDescription.length) return '';
  return `<section class="product-description bg-card-surface" aria-labelledby="product-${product.id}-description">
    <div class="container text-start">
      <h2 id="product-${product.id}-description" class="mb-4 text-xl font-semibold leading-9 lg:mb-6 lg:text-2xl">توضیحات محصول</h2>
      <div class="max-w-5xl space-y-4 text-base leading-8 md:leading-9">
        ${product.fullDescription.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('\n')}
      </div>
    </div>
  </section>`;
}
