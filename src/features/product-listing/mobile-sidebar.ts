export function initializeMobileSidebar(root: HTMLElement): void {
  const mobile = window.matchMedia('(width < 64rem)');
  const sections = Array.from(root.querySelectorAll<HTMLButtonElement>('.shop-trigger'), (button) => ({
    button,
    panel: document.getElementById(button.getAttribute('aria-controls')!),
  }));

  function expand(active?: HTMLButtonElement): void {
    for (const { button, panel } of sections) {
      button.setAttribute('aria-expanded', String(button === active));
      if (panel) panel.inert = mobile.matches && button !== active;
    }
  }

  for (const { button } of sections) {
    button.addEventListener('click', () => {
      expand(button.getAttribute('aria-expanded') === 'true' ? undefined : button);
    });
  }

  // Measure the actual rows, including wrapped Persian labels and font changes.
  const rows = new Map<HTMLElement, HTMLElement[]>();
  const observer = new ResizeObserver(() => {
    for (const [list, items] of rows) {
      const height = items.reduce((sum, item) => sum + item.getBoundingClientRect().height, 0);
      if (height) list.style.setProperty('--four-rows', `${height}px`);
    }
  });
  for (const list of root.querySelectorAll<HTMLElement>('.shop-options')) {
    const items = Array.from(list.querySelectorAll<HTMLElement>('a, label'));
    if (items.length > 4) rows.set(list, items.slice(0, 4));
  }

  function syncLayout(): void {
    expand();
    observer.disconnect();
    if (!mobile.matches) return;
    for (const items of rows.values()) {
      for (const item of items) observer.observe(item);
    }
  }

  mobile.addEventListener('change', syncLayout);
  syncLayout();
}
