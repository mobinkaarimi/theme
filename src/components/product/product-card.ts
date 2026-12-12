import { escapeHtml } from '../common/html.ts';
import type { Product } from '../../types/product.ts';

const priceFormatter = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 });

export function renderProductCard(product: Product): string {
  const categoryLinks = product.categories.map((category) =>
    `<a href="${escapeHtml(category.href ?? '#')}" class="focus-visible:underline">${escapeHtml(category.label)}</a>`,
  ).join('، ');

  return `<article class="card product-card relative flex w-full min-w-0 flex-col rounded-card border border-card-border bg-white">
    <a href="${escapeHtml(product.url)}" class="product-card__media relative block aspect-card-media shrink-0 rounded-t-card bg-white">
      <img src="%BASE_URL%${escapeHtml(product.image.src)}" width="${product.image.width}" height="${product.image.height}" alt="${escapeHtml(product.image.alt)}" loading="lazy" decoding="async" draggable="false" class="product-card__image absolute inset-0 m-auto h-full w-9/10 object-contain" />
    </a>
    <div class="flex flex-1 flex-col rounded-b-card bg-card-surface p-4">
      <h3 class="min-h-12 text-lg font-semibold leading-6">
        <a href="${escapeHtml(product.url)}" class="line-clamp-2 break-words">${escapeHtml(product.title)}</a>
      </h3>
      <p class="mt-5 truncate text-base leading-6 text-card-accent">${categoryLinks}</p>
      <p class="mt-2 line-clamp-2 min-h-11 break-words text-sm leading-5.5 text-card-muted">${escapeHtml(product.description)}</p>
      <div class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
        <p class="inline-flex items-baseline gap-1 whitespace-nowrap text-base font-semibold leading-6">
          <bdi dir="ltr">${priceFormatter.format(product.price)}</bdi><span>تومان</span>
        </p>
        <button type="button" class="card-action ms-auto shrink-0 rounded-md bg-ink px-2.5 py-1 text-sm leading-6 text-white" data-product-id="${product.id}" aria-label="${escapeHtml(`افزودن ${product.title} به سبد خرید`)}">افزودن</button>
      </div>
    </div>
  </article>`;
}
