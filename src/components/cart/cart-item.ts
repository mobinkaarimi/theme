import { escapeHtml } from '../common/html.ts';
import { formatToman } from '../common/format.ts';
import { renderPurchaseControl } from './purchase-control.ts';
import type { CartItem } from '../../types/cart.ts';

export function renderCartItem({ id, title, url, image, options, unitPrice }: CartItem): string {
  return `<li class="cart-item grid min-h-20 min-w-0 items-center gap-x-4 gap-y-2 rounded-card bg-header px-4 py-4" data-cart-item="${escapeHtml(id)}">
    <a href="${escapeHtml(url)}" class="cart-item__image block size-14 rounded-lg bg-white p-1">
      <img src="${import.meta.env.BASE_URL}${escapeHtml(image.src)}" width="${image.width}" height="${image.height}" alt="${escapeHtml(image.alt)}" decoding="async" class="h-full w-full object-contain" />
    </a>
    <div class="cart-item__title min-w-0">
      <h3 class="break-words text-base font-medium leading-7 lg:text-lg">
        <a href="${escapeHtml(url)}" class="focus-visible:underline">${escapeHtml(title)}</a>
      </h3>
      ${options ? `<p class="text-sm leading-6 text-card-muted">${escapeHtml(options)}</p>` : ''}
    </div>
    <p class="cart-item__price text-base font-medium leading-7"><span class="sr-only">قیمت واحد </span>${formatToman(unitPrice)}</p>
    ${renderPurchaseControl([title, options].filter(Boolean).join('، '))}
  </li>`;
}
