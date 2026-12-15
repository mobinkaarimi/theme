import { escapeHtml } from '../common/html.ts';
import type { Article } from '../../types/article.ts';

export function renderArticleCard(article: Article): string {
  return `<article class="card article-card relative flex w-full min-w-0 flex-col rounded-card border border-card-accent bg-white">
    <a href="${escapeHtml(article.url)}" class="article-card__media block aspect-card-media overflow-hidden rounded-t-card">
      <img src="%BASE_URL%${escapeHtml(article.image.src)}" width="${article.image.width}" height="${article.image.height}" alt="${escapeHtml(article.image.alt)}" loading="lazy" decoding="async" draggable="false" class="h-full w-full object-cover" />
    </a>
    <div class="card__body flex flex-1 flex-col rounded-b-card bg-card-surface p-4">
      <h3 class="text-lg font-semibold leading-6">
        <a href="${escapeHtml(article.url)}" class="block truncate">${escapeHtml(article.title)}</a>
      </h3>
      <p class="card__description mb-6 mt-4 line-clamp-2 min-h-11 break-words text-sm leading-5.5 text-card-muted">${escapeHtml(article.excerpt)}</p>
      <a href="${escapeHtml(article.url)}" class="card-action mt-auto block rounded-md bg-ink px-3 py-2 text-center text-sm leading-6 text-white" aria-label="${escapeHtml(`ادامه مطلب: ${article.title}`)}">ادامه مطلب</a>
    </div>
  </article>`;
}
