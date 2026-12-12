export function initializeHeroSliders(): void {
  document.querySelectorAll<HTMLElement>('[data-hero-slider]').forEach((slider) => {
    const viewport = slider.querySelector<HTMLElement>('[data-hero-viewport]');
    const previous = slider.querySelector<HTMLButtonElement>('[data-carousel-direction="previous"]');
    const next = slider.querySelector<HTMLButtonElement>('[data-carousel-direction="next"]');
    const status = slider.querySelector<HTMLElement>('[data-hero-status]');
    const slides = Array.from(slider.querySelectorAll<HTMLElement>('[data-hero-slide]'));

    if (!viewport || !previous || !next || slides.length < 2) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function moveSlide(direction: number): void {
      if (!viewport) return;

      const currentIndex = Math.round(Math.abs(viewport.scrollLeft) / viewport.clientWidth);
      const nextIndex = (currentIndex + direction + slides.length) % slides.length;

      // Native RTL scrolling starts at zero and moves into negative offsets.
      viewport.scrollTo({
        left: -nextIndex * viewport.clientWidth,
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
      if (status) status.textContent = slides[nextIndex]?.getAttribute('aria-label') ?? '';
    }

    previous.addEventListener('click', () => moveSlide(-1));
    next.addEventListener('click', () => moveSlide(1));
  });
}
