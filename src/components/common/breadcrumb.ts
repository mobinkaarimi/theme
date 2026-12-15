import { escapeHtml } from './html.ts';

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

export function renderBreadcrumb(items: readonly BreadcrumbItem[]): string {
  return `<nav aria-label="مسیر راهنما" class="text-sm font-medium leading-6 text-card-accent">
    <ol class="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      ${items.map((item, index) => {
        const current = index === items.length - 1 ? ' aria-current="page"' : '';
        return `<li class="flex min-w-0 items-baseline gap-2">
          ${index > 0 ? '<span aria-hidden="true">/</span>' : ''}
          ${item.href
            ? `<a href="${escapeHtml(item.href)}" class="break-words focus-visible:underline"${current}>${escapeHtml(item.label)}</a>`
            : `<span class="break-words"${current}>${escapeHtml(item.label)}</span>`}
        </li>`;
      }).join('\n')}
    </ol>
  </nav>`;
}
