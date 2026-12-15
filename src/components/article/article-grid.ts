import { renderArticleCard } from './article-card.ts';
import type { Article } from '../../types/article.ts';

export function renderArticleGrid(articles: readonly Article[]): string {
  return `<section class="mt-12" aria-labelledby="shop-articles-heading">
    <h2 id="shop-articles-heading" class="sr-only">نوشته‌های پیشنهادی</h2>
    <ul class="catalog-grid grid grid-cols-1 gap-x-6 gap-y-10">
      ${articles.map((article) => `<li class="min-w-0 [&>article]:h-full">${renderArticleCard(article)}</li>`).join('\n')}
    </ul>
  </section>`;
}
