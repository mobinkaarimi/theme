import { renderHeroSlider } from '../components/home/hero-slider.ts';
import { renderCategorySection } from '../components/category/category-section.ts';
import { renderProductCarousel } from '../components/product/product-carousel.ts';
import { renderArticleCarousel } from '../components/article/article-carousel.ts';
import { heroSlides } from '../data/hero-slides.ts';
import { categories } from '../data/categories.ts';
import { popularProducts, latestArticles } from '../data/homepage.ts';

export function renderHomePage(): string {
  return `<h1 class="sr-only">سکرت هوم؛ لوازم آشپزخانه و خانه</h1>
    ${renderHeroSlider(heroSlides)}
    ${renderCategorySection(categories)}
    <div class="home-carousels pt-6 pb-10 max-lg:space-y-10 lg:py-4">
      ${renderProductCarousel({ id: 'popular-products', products: popularProducts, heading: 'محصولات پرطرفدار' })}
      ${renderArticleCarousel({ id: 'latest-articles', articles: latestArticles, heading: 'آخرین نوشته' })}
    </div>`;
}
