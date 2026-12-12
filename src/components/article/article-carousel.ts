import { renderCarousel } from '../common/carousel.ts';
import { renderArticleCard } from './article-card.ts';
import type { Article } from '../../types/article.ts';

interface ArticleCarouselOptions {
  id: string;
  articles: readonly Article[];
  heading?: string;
  label?: string;
}

export function renderArticleCarousel({ id, articles, heading, label = 'مقالات' }: ArticleCarouselOptions): string {
  return renderCarousel({ id, label, heading, slides: articles.map(renderArticleCard) });
}
