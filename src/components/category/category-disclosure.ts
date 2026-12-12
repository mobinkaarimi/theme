export function initializeCategoryDisclosures(): void {
  document.querySelectorAll<HTMLDetailsElement>('[data-category-disclosure]').forEach((details) => {
    const summary = details.querySelector<HTMLElement>('summary');
    const panel = details.querySelector<HTMLElement>('[data-category-extra]');

    if (!summary || !panel) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animation: Animation | null = null;

    summary.addEventListener('click', (event) => {
      // Native details remains the fallback, including when reduced motion is requested.
      if (reducedMotion.matches) return;
      event.preventDefault();
      if (animation) return;

      const opening = !details.open;
      if (opening) details.open = true;

      const fullHeight = `${panel.scrollHeight}px`;
      panel.inert = true;
      panel.classList.add('overflow-hidden');
      animation = panel.animate(
        [{ height: opening ? '0px' : fullHeight }, { height: opening ? fullHeight : '0px' }],
        { duration: 280, easing: 'ease-in-out' },
      );
      animation.onfinish = () => {
        details.open = opening;
        panel.inert = false;
        panel.classList.remove('overflow-hidden');
        animation = null;
      };
    });
  });
}
