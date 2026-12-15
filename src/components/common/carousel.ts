import { escapeHtml } from './html.ts';
import { renderCarouselControl } from './carousel-control.ts';
import { renderSectionHeading } from './section-heading.ts';

interface CarouselOptions {
  id: string;
  label: string;
  slides: readonly string[];
  heading?: string;
  imageOverflow?: boolean;
}

// Slide HTML is produced by trusted card renderers, never by mock content fields.
export function renderCarousel({ id, label, slides, heading, imageOverflow = false }: CarouselOptions): string {
  if (slides.length === 0) return '';

  const viewportId = `${id}-viewport`;
  const headingId = `${id}-heading`;
  const name = heading ? `aria-labelledby="${escapeHtml(headingId)}"` : `aria-label="${escapeHtml(label)}"`;

  return `<section class="content-carousel mx-auto max-w-wide${imageOverflow ? ' content-carousel--image-overflow' : ''}" dir="rtl" aria-roledescription="اسلایدر" ${name} data-carousel>
    ${heading ? `<div class="content-carousel__heading container">${renderSectionHeading(heading, headingId)}</div>` : ''}
    <div class="content-carousel__body relative">
      <div class="container">
        <div id="${escapeHtml(viewportId)}" class="content-carousel__viewport" tabindex="0" aria-label="${escapeHtml(label)}" data-carousel-viewport>
          <div class="content-carousel__track">
            ${slides.map((slide) => `<div class="content-carousel__slide">${slide}</div>`).join('\n')}
          </div>
        </div>
      </div>
      ${renderCarouselControl({ direction: 'previous', controlsId: viewportId, label: `${label} قبلی`, disabled: true })}
      ${renderCarouselControl({ direction: 'next', controlsId: viewportId, label: `${label} بعدی`, disabled: true })}
    </div>
  </section>`;
}
