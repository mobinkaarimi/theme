import { escapeHtml } from '../common/html.ts';
import type { Category } from '../../types/category.ts';

export function renderCategoryCard(category: Category, mobileExtra = false): string {
  return `<li${mobileExtra ? ' data-category-mobile-extra' : ''}>
    <a href="${escapeHtml(category.href ?? '#')}" class="category-card flex h-full flex-col items-center gap-2 text-center md:gap-3" data-category="${escapeHtml(category.id)}">
      <span aria-hidden="true" class="category-card__icon size-[clamp(2.625rem,11.75vw,3.25rem)] shrink-0 md:size-16 lg:size-20" style="mask-image: url('%BASE_URL%${escapeHtml(category.icon)}')"></span>
      <span class="text-sm font-medium leading-5 text-accent max-md:text-balance">${escapeHtml(category.label)}</span>
    </a>
  </li>`;
}
