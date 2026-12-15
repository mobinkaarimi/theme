import { escapeHtml } from '../common/html.ts';
import { renderProductPrice } from './product-price.ts';
import type { Product } from '../../types/product.ts';

export function renderProductCard(product: Product): string {
  const url = escapeHtml(product.url);
  const action = product.type === 'variable' ? 'انتخاب گزینه‌ها' : 'مشاهده محصول';
  const categoryLinks = product.categories.map(({ id, href, label }) => href
    ? `<a href="${escapeHtml(href)}" class="focus-visible:underline" data-product-category="${escapeHtml(id)}">${escapeHtml(label)}</a>`
    : escapeHtml(label)).join('، ');

  return `<article class="card product-card relative flex w-full min-w-0 flex-col rounded-card border border-card-border/30 bg-white">
    <a href="${url}" class="product-card__media relative block aspect-card-media shrink-0 rounded-t-card bg-white">
      <img src="%BASE_URL%${escapeHtml(product.image.src)}" width="${product.image.width}" height="${product.image.height}" alt="${escapeHtml(product.image.alt)}" loading="lazy" decoding="async" draggable="false" class="product-card__image absolute inset-0 m-auto h-full w-9/10 object-contain" />
    </a>
    <div class="card__body flex min-w-0 flex-1 flex-col rounded-b-card bg-card-surface p-4">
      <h3 class="font-semibold">
        <a href="${url}" class="line-clamp-2 break-words">${escapeHtml(product.title)}</a>
      </h3>
      <p class="product-card__categories truncate text-sm leading-6 text-card-accent">${categoryLinks}</p>
      <p class="card__description mt-2 line-clamp-2 break-words text-sm leading-6 text-card-muted">${escapeHtml(product.description)}</p>
      <div class="product-card__actions mt-auto grid items-center gap-3 pt-4">
        <p class="price-slot">${renderProductPrice(product)}</p>
        <a href="${url}" class="card-action rounded-xl bg-ink text-center text-sm font-medium leading-6 text-white" aria-label="${escapeHtml(`${action}، ${product.title}`)}">${action}</a>
      </div>
    </div>
  </article>`;
}
