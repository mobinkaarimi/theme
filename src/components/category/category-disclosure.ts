export function initializeCategoryDisclosures(): void {
  document.querySelectorAll<HTMLDetailsElement>('[data-category-disclosure]').forEach((details) => {
    const summary = details.querySelector<HTMLElement>('summary');
    const panel = details.querySelector<HTMLElement>('[data-category-extra]');
    const preview = details.parentElement?.querySelector<HTMLElement>('[data-category-preview]');
    const extra = panel?.querySelector('ul');

    if (!summary || !panel || !preview || !extra) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(width < 48rem)');
    const mobileExtras = Array.from(preview.querySelectorAll<HTMLElement>('[data-category-mobile-extra]'));
    let animation: Animation | null = null;

    // Move the same links into the animated panel so tab order follows the summary.
    const syncLayout = () => {
      animation?.finish();
      const focused = document.activeElement;
      const movingFocus = focused instanceof HTMLElement && mobileExtras.some((item) => item.contains(focused));
      if (mobile.matches) extra.prepend(...mobileExtras);
      else preview.append(...mobileExtras);
      if (movingFocus) {
        const target = mobile.matches && !details.open ? summary : focused;
        target.focus({ preventScroll: true });
      }
    };
    mobile.addEventListener('change', syncLayout);
    syncLayout();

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
