import EmblaCarousel, { type EmblaCarouselType } from 'embla-carousel';

function bindProductMotion(embla: EmblaCarouselType, reducedMotion: MediaQueryList): void {
  let enlarged: HTMLElement | undefined;
  let frame = 0;
  let moving = false;
  let pressed = false;

  function reset(): void {
    cancelAnimationFrame(frame);
    frame = 0;
    enlarged?.removeAttribute('data-settled');
    enlarged = undefined;
  }

  function startMoving(): void {
    if (moving) return;
    moving = true;
    reset();
  }

  function settle(): void {
    moving = false;
    if (pressed || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (pressed || moving) return;
      // One slide per step with start alignment makes this the leading product.
      const slide = embla.slideNodes()[embla.selectedScrollSnap()];
      if (slide === enlarged) return;
      enlarged?.removeAttribute('data-settled');
      enlarged = slide;
      enlarged?.setAttribute('data-settled', '');
    });
  }

  function initialize(): void {
    pressed = false;
    if (enlarged !== embla.slideNodes()[embla.selectedScrollSnap()]) reset();
    settle();
  }

  // A tap or vertical page scroll should not shrink an otherwise stationary image.
  embla.on('pointerDown', () => { pressed = true; });
  embla.on('pointerUp', () => {
    pressed = false;
    if (!moving) settle();
  });
  embla.on('scroll', startMoving).on('settle', settle);
  embla.on('select', () => {
    startMoving();
    // Instant jumps can emit settle before select. Keyboard focus also jumps.
    if (reducedMotion.matches) settle();
  });
  embla.on('slideFocus', settle).on('reInit', initialize).on('destroy', reset);
  initialize();
}

export function initializeCarousels(): void {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((carousel) => {
    if (carousel.hasAttribute('data-embla-ready')) return;

    const viewport = carousel.querySelector<HTMLElement>('[data-carousel-viewport]');
    const previous = carousel.querySelector<HTMLButtonElement>('[data-carousel-direction="previous"]');
    const next = carousel.querySelector<HTMLButtonElement>('[data-carousel-direction="next"]');
    if (!viewport || !previous || !next) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const embla = EmblaCarousel(viewport, {
      direction: 'rtl',
      align: 'start',
      slidesToScroll: 1,
      containScroll: 'trimSnaps',
      loop: false,
      duration: 28,
      breakpoints: { [reducedMotion.media]: { duration: 0 } },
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
    if (viewport.querySelector('.product-card')) bindProductMotion(embla, reducedMotion);
    embla.on('destroy', () => {
      previous.removeEventListener('click', scrollPrevious);
      next.removeEventListener('click', scrollNext);
      viewport.removeEventListener('keydown', onKeyDown);
      carousel.removeAttribute('data-embla-ready');
    });
    // Keep native horizontal scrolling until this instance and its controls are ready.
    updateControls();
    carousel.setAttribute('data-embla-ready', '');
  });
}
