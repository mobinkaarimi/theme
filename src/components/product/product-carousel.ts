import { renderCarousel } from '../common/carousel.ts';
import { renderProductCard } from './product-card.ts';
import type { Product } from '../../types/product.ts';

interface ProductCarouselOptions {
  id: string;
  products: readonly Product[];
  label?: string;
  heading?: string;
}

export function renderProductCarousel({ id, products, heading, label = 'محصولات' }: ProductCarouselOptions): string {
  return renderCarousel({ id, label, heading, slides: products.map(renderProductCard), imageOverflow: true });
}
