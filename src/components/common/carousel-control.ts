import { escapeHtml } from './html.ts';

interface CarouselControlOptions {
  direction: 'previous' | 'next';
  controlsId: string;
  label: string;
  disabled?: boolean;
}

export function renderCarouselControl({ direction, controlsId, label, disabled = false }: CarouselControlOptions): string {
  const previous = direction === 'previous';

  return `<button type="button" class="edge-tab carousel-control ${previous ? 'carousel-control--previous' : 'carousel-control--next'}" aria-label="${escapeHtml(label)}" aria-controls="${escapeHtml(controlsId)}" data-carousel-direction="${direction}"${disabled ? ' disabled' : ''}>
    <img src="%BASE_URL%assets/svg/arrow-style.svg" width="24" height="12" alt="" class="${previous ? 'carousel-control-arrow--previous' : 'carousel-control-arrow--next'}" />
  </button>`;
}
