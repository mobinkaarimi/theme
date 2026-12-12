import { escapeHtml } from '../common/html.ts';
import { renderCarouselControl } from '../common/carousel-control.ts';
import type { HeroSlide } from '../../types/hero-slide.ts';

export function renderHeroSlider(slides: readonly HeroSlide[]): string {
  if (slides.length === 0) return '';

  const numbers = new Intl.NumberFormat('fa-IR');
  const slideMarkup = slides.map((slide, index) => {
    const label = `اسلاید ${numbers.format(index + 1)} از ${numbers.format(slides.length)}`;

    return `<div class="h-full w-full shrink-0 snap-start" role="group" aria-roledescription="اسلاید" aria-label="${escapeHtml(label)}" data-hero-slide>
      <img src="%BASE_URL%${escapeHtml(slide.image)}" width="${slide.width}" height="${slide.height}" alt="${escapeHtml(slide.alt)}" class="block h-full w-full object-cover" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
    </div>`;
  }).join('\n');
  const disabled = slides.length < 2;

  return `<section class="hero-slider relative" role="region" aria-roledescription="اسلایدر" aria-label="مجموعه‌های سکرت هوم" data-hero-slider>
    <div id="hero-slides" class="hero-viewport flex aspect-hero snap-x snap-mandatory overflow-x-auto" tabindex="${slides.length > 1 ? '0' : '-1'}" aria-label="تصاویر مجموعه‌های سکرت هوم" data-hero-viewport>
      ${slideMarkup}
    </div>
    ${renderCarouselControl({ direction: 'previous', controlsId: 'hero-slides', label: 'اسلاید قبلی', disabled })}
    ${renderCarouselControl({ direction: 'next', controlsId: 'hero-slides', label: 'اسلاید بعدی', disabled })}
    <p class="sr-only" aria-live="polite" aria-atomic="true" data-hero-status></p>
  </section>`;
}
