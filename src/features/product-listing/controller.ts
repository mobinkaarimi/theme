import { formatPersianNumber, formatToman } from '../../components/common/format.ts';
import { createDefaultFilterState, filterAndSortProducts, getPriceBounds } from './filtering.ts';
import { readFilterState, writeFilterState } from './url-state.ts';
import { initializeMobileSidebar } from './mobile-sidebar.ts';
import type { ProductAttribute } from '../../types/product-attribute.ts';
import type { ProductListingItem } from '../../types/product-listing.ts';

type HistoryMode = 'push' | 'replace' | 'none';

export function initializeProductListing(): void {
  const root = document.querySelector<HTMLElement>('[data-product-listing]');
  if (!root || root.dataset.listingInitialized) return;

  const grid = root.querySelector<HTMLUListElement>('[data-product-grid]');
  const form = root.querySelector<HTMLFormElement>('[data-product-filters]');
  const minInput = root.querySelector<HTMLInputElement>('[data-min-price]');
  const maxInput = root.querySelector<HTMLInputElement>('[data-max-price]');
  const minLabel = root.querySelector<HTMLOutputElement>('[data-min-price-label]');
  const maxLabel = root.querySelector<HTMLOutputElement>('[data-max-price-label]');
  const priceRange = root.querySelector<HTMLElement>('[data-price-range]');
  const status = root.querySelector<HTMLElement>('[data-result-count]');
  const emptyResults = root.querySelector<HTMLElement>('[data-empty-results]');
  if (!grid || !form || !minInput || !maxInput || !minLabel || !maxLabel || !priceRange || !status || !emptyResults) return;

  initializeMobileSidebar(root);
  const categoryTrigger = root.querySelector<HTMLButtonElement>('[aria-controls="shop-categories-panel"]');
  const entries = Array.from(grid.querySelectorAll<HTMLLIElement>('[data-product-entry]'));
  const elementsById = new Map(entries.map((element) => [Number(element.dataset.id), element]));
  // Read only the build-rendered filtering contract, never a second catalog dataset.
  const products: ProductListingItem[] = entries.map((element) => ({
    id: Number(element.dataset.id),
    categoryIds: element.dataset.categories?.split(',').filter(Boolean) ?? [],
    price: Number(element.dataset.price),
    brand: element.dataset.brand ?? '',
    material: element.dataset.material ?? '',
    colors: element.dataset.colors?.split(',').filter(Boolean) ?? [],
    salesCount: Number(element.dataset.sales),
  }));
  const categoryLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-shop-category]'));
  const filterGroups = form.querySelectorAll<HTMLDetailsElement>('.shop-filter-group');
  const checkboxes = Array.from(form.querySelectorAll<HTMLInputElement>('[data-attribute]'));
  const sortButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-sort-order]'));
  const sidebarReset = root.querySelector<HTMLButtonElement>('[data-sidebar-reset]');
  const bounds = getPriceBounds(products);
  const attributeValues = (attribute: ProductAttribute, selectedOnly = false): string[] => (
    checkboxes.filter((input) => input.dataset.attribute === attribute && (!selectedOnly || input.checked))
      .map((input) => input.value)
  );
  const available = {
    categories: categoryLinks.map((link) => link.dataset.shopCategory ?? '').filter(Boolean),
    colors: attributeValues('color'),
    brands: attributeValues('brand'),
    materials: attributeValues('material'),
  };
  let state = readFilterState(new URLSearchParams(window.location.search), bounds, available);
  let editingPrice = false;

  // The native toggle event can arrive after the next Tab during a closing transition.
  for (const group of filterGroups) {
    const panel = group.querySelector<HTMLElement>('summary + *');
    if (!panel) continue;
    new MutationObserver(() => {
      panel.inert = !group.open;
    }).observe(group, { attributeFilter: ['open'] });
  }

  const showSelectedGroups = (): void => {
    filterGroups.forEach((group) => {
      if (group.querySelector('input:checked')) group.open = true;
    });
  };

  const applyState = (historyMode: HistoryMode): void => {
    const results = filterAndSortProducts(products, state);
    const visibleIds = new Set(results.map((product) => product.id));
    for (const element of entries) element.hidden = !visibleIds.has(Number(element.dataset.id));
    // Move existing card nodes. There is no browser card renderer or innerHTML update.
    for (const product of results) {
      const element = elementsById.get(product.id);
      if (element) grid.append(element);
    }
    emptyResults.hidden = results.length !== 0;
    status.textContent = `${formatPersianNumber(results.length)} محصول`;

    for (const link of categoryLinks) {
      if (link.dataset.shopCategory === state.category) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    for (const button of sortButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.sortOrder === state.sort));
    }
    for (const input of checkboxes) {
      const values = input.dataset.attribute === 'color' ? state.colors
        : input.dataset.attribute === 'brand' ? state.brands : state.materials;
      input.checked = values.includes(input.value);
    }
    minInput.value = String(state.minPrice);
    maxInput.value = String(state.maxPrice);
    minInput.setAttribute('aria-valuetext', formatToman(state.minPrice));
    maxInput.setAttribute('aria-valuetext', formatToman(state.maxPrice));
    minLabel.value = formatToman(state.minPrice);
    maxLabel.value = formatToman(state.maxPrice);
    const span = bounds.max - bounds.min;
    const position = (price: number): number => span ? (price - bounds.min) / span : 0;
    const start = position(state.minPrice);
    const end = position(state.maxPrice);
    priceRange.style.setProperty('--price-start', `${start * 100}%`);
    priceRange.style.setProperty('--price-end', `${end * 100}%`);
    priceRange.style.setProperty('--price-midpoint', String((start + end) / 2));
    // At either limit only one handle can move. Give it the whole touch target.
    priceRange.style.setProperty('--price-split', end === 0 ? '0%' : start === 1 ? '100%' : '');
    if (sidebarReset) {
      sidebarReset.hidden = !(
        state.category || state.colors.length || state.brands.length || state.materials.length
        || state.minPrice !== bounds.min || state.maxPrice !== bounds.max || state.sort !== 'price'
      );
    }

    if (historyMode !== 'none') {
      const next = writeFilterState(new URL(window.location.href), state, bounds);
      if (next.href !== window.location.href) {
        if (historyMode === 'push') window.history.pushState(null, '', next);
        else window.history.replaceState(null, '', next);
      }
    }
  };

  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const reset = event.target.closest<HTMLButtonElement>('[data-reset-filters]');
    if (reset) {
      const focusWasInEmptyState = emptyResults.contains(reset);
      state = createDefaultFilterState(bounds);
      editingPrice = false;
      applyState('push');
      // The empty state/reset controls disappear; keep keyboard focus on a visible control.
      if (focusWasInEmptyState || reset === sidebarReset) {
        const target = categoryLinks[0]?.closest('[inert]') ? categoryTrigger : categoryLinks[0];
        target?.focus({ preventScroll: true });
      }
      return;
    }

    const sort = event.target.closest<HTMLButtonElement>('[data-sort-order]');
    if (sort) {
      const order = sort.dataset.sortOrder;
      if (order !== 'price' && order !== 'popularity') return;
      state = { ...state, sort: order };
      editingPrice = false;
      applyState('push');
      return;
    }

    const category = event.target.closest<HTMLAnchorElement>('[data-shop-category], [data-product-category]');
    if (!category || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const id = category.dataset.shopCategory ?? category.dataset.productCategory ?? '';
    if (id && !available.categories.includes(id)) return;
    event.preventDefault();
    state = { ...state, category: id };
    editingPrice = false;
    applyState('push');
    const activeLink = categoryLinks.find((link) => link.dataset.shopCategory === id);
    if (activeLink?.closest('[inert]')) categoryTrigger?.click();
    activeLink?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (category.hasAttribute('data-product-category')) activeLink?.focus({ preventScroll: true });
  });

  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (event.target === minInput || event.target === maxInput) {
      editingPrice = false;
      return;
    }
    if (!event.target.hasAttribute('data-attribute')) return;
    state = {
      ...state,
      colors: attributeValues('color', true),
      brands: attributeValues('brand', true),
      materials: attributeValues('material', true),
    };
    editingPrice = false;
    applyState('push');
  });

  form.addEventListener('input', (event) => {
    if (event.target === minInput) {
      state = { ...state, minPrice: Math.min(Number(minInput.value), state.maxPrice) };
    } else if (event.target === maxInput) {
      state = { ...state, maxPrice: Math.max(Number(maxInput.value), state.minPrice) };
    } else return;
    // One history entry for an entire drag, with live results on every input event.
    applyState(editingPrice ? 'replace' : 'push');
    editingPrice = true;
  });

  window.addEventListener('popstate', () => {
    state = readFilterState(new URLSearchParams(window.location.search), bounds, available);
    editingPrice = false;
    applyState('none');
    showSelectedGroups();
  });

  applyState('replace');
  showSelectedGroups();
  root.querySelectorAll<HTMLFieldSetElement>('[data-listing-controls]').forEach((fieldset) => {
    fieldset.disabled = false;
  });
  minInput.disabled = maxInput.disabled = bounds.min === bounds.max;
  root.dataset.listingInitialized = 'true';
}
