export const mobilePurchase = window.matchMedia('(width < 64rem)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function initializePurchaseBar(root: HTMLElement): void {
  const bar = root.querySelector<HTMLElement>('.product-buy');
  const anchor = root.querySelector<HTMLElement>('.product-buy-anchor');
  if (!bar || !anchor) return;

  // Reserve the panel's real height in the flow, including stock and error messages.
  const reserveSpace = () => {
    document.documentElement.style.setProperty('--product-bar-height', `${bar.offsetHeight}px`);
  };
  const size = new ResizeObserver(reserveSpace);

  // The anchor extends below the slot by the clearance for the moving navigation.
  // The same live controls stay mounted and retain focus during each handoff.
  const visibility = new IntersectionObserver(([entry]) => {
    const docked = entry.intersectionRatio < 0.999;
    if (docked === bar.hasAttribute('data-docked')) return;
    bar.toggleAttribute('data-docked', docked);
    if (entry.boundingClientRect.top < 1 && !reducedMotion.matches) {
      bar.animate([{ opacity: 0.65, translate: '0 4px' }, { opacity: 1, translate: '0 0' }],
        { duration: 160, easing: 'ease-out' });
    }
  }, { threshold: 0.999 });

  const syncViewport = () => {
    if (!mobilePurchase.matches) {
      visibility.disconnect();
      size.disconnect();
      bar.removeAttribute('data-docked');
      document.documentElement.style.removeProperty('--product-bar-height');
      return;
    }
    reserveSpace();
    const { top, bottom } = anchor.getBoundingClientRect();
    bar.toggleAttribute('data-docked', top < 0 || bottom > document.documentElement.clientHeight);
    size.observe(bar, { box: 'border-box' });
    visibility.observe(anchor);
  };
  mobilePurchase.addEventListener('change', syncViewport);
  syncViewport();
}

export function guideToOptions(fieldsets: readonly HTMLFieldSetElement[]): void {
  const field = fieldsets.find((group) => !group.querySelector(':checked'))
    ?? fieldsets.find((group) => group.querySelector('[data-unavailable] :checked'))
    ?? fieldsets[0];
  if (!field) return;
  const input = field.querySelector<HTMLInputElement>('input:checked')
    ?? field.querySelector<HTMLInputElement>('label:not([data-unavailable]) input')
    ?? field.querySelector<HTMLInputElement>('input');
  input?.focus({ preventScroll: true });
  field.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'center' });
}
