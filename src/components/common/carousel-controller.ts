import EmblaCarousel from 'embla-carousel';

export function initializeCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((carousel) => {
    if (carousel.hasAttribute('data-embla-ready')) return;

    const viewport = carousel.querySelector<HTMLElement>('[data-carousel-viewport]');
    const previous = carousel.querySelector<HTMLButtonElement>('[data-carousel-direction="previous"]');
    const next = carousel.querySelector<HTMLButtonElement>('[data-carousel-direction="next"]');
    if (!viewport || !previous || !next) return;

    carousel.setAttribute('data-embla-ready', '');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const embla = EmblaCarousel(viewport, {
      direction: 'rtl',
      align: 'start',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
      loop: false,
      duration: 28,
      breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
    });

    const scrollPrevious = () => embla.scrollPrev(reducedMotion.matches);
    const scrollNext = () => embla.scrollNext(reducedMotion.matches);
    const updateControls = () => {
      previous.disabled = !embla.canScrollPrev();
      next.disabled = !embla.canScrollNext();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target !== viewport) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollNext();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollPrevious();
      }
    };

    previous.addEventListener('click', scrollPrevious);
    next.addEventListener('click', scrollNext);
    viewport.addEventListener('keydown', onKeyDown);
    embla.on('select', updateControls).on('reInit', updateControls);
    embla.on('destroy', () => {
      previous.removeEventListener('click', scrollPrevious);
      next.removeEventListener('click', scrollNext);
      viewport.removeEventListener('keydown', onKeyDown);
      carousel.removeAttribute('data-embla-ready');
    });
    updateControls();
  });
}
