import { escapeHtml } from '../common/html.ts';
import type { Category } from '../../types/category.ts';

export function renderCategoryCard(category: Category): string {
  return `<li>
    <a href="${escapeHtml(category.href ?? '#')}" class="flex flex-col items-center gap-3 text-center" data-category="${escapeHtml(category.id)}">
      <img src="%BASE_URL%${escapeHtml(category.icon)}" width="80" height="80" alt="" loading="lazy" class="size-20 object-contain" />
      <span class="text-sm font-medium leading-5 text-accent">${escapeHtml(category.label)}</span>
    </a>
  </li>`;
}
