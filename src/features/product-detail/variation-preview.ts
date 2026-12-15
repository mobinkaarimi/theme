import { renderOfferPrice } from '../../components/product/product-price.ts';
import { cartItemId } from '../cart/items.ts';
import { bindPurchaseControls, syncPurchaseControl } from '../cart/purchase-control.ts';
import { watchCart } from '../cart/store.ts';
import { getMinimumVariation, getPurchasableVariations, resolveVariation } from './variations.ts';
import { selectGalleryImage } from './gallery.ts';
import { guideToOptions, initializePurchaseBar, mobilePurchase } from './purchase-bar.ts';
import type { VariationPreviewConfig } from './variations.ts';
import type { VariationSelection } from '../../types/product.ts';

export function initializeProductPurchase(): void {
  document.querySelectorAll<HTMLElement>('[data-product-detail]').forEach((root) => {
    const control = root.querySelector<HTMLElement>('[data-purchase]');
    if (!control || root.hasAttribute('data-purchase-ready')) return;
    root.setAttribute('data-purchase-ready', '');
    bindPurchaseControls(root);
    const productId = Number(root.dataset.productId);
    const preview = root.querySelector<HTMLElement>('[data-variation-preview]');
    if (!preview) {
      watchCart(() => syncPurchaseControl(control, cartItemId(productId)));
      initializePurchaseBar(root);
      return;
    }

    const price = root.querySelector<HTMLElement>('[data-variation-price]');
    const status = root.querySelector<HTMLElement>('[data-variation-status]');
    const reset = preview.querySelector<HTMLButtonElement>('[data-variation-reset]');
    const gallery = root.querySelector<HTMLElement>('[data-product-gallery]');
    const controls = Array.from(preview.querySelectorAll<HTMLFieldSetElement>('[data-variation-controls]'));
    const inputs = Array.from(preview.querySelectorAll<HTMLInputElement>('[data-variation-attribute]'));
    if (!price || !status || !reset || !controls.length || !inputs.length) return;

    const config: VariationPreviewConfig = JSON.parse(preview.dataset.variationConfig ?? '{}');
    const { attributes, variations } = config;
    const available = getPurchasableVariations(config);
    const minimum = getMinimumVariation(config);
    const error = root.querySelector<HTMLElement>('[data-cart-error]');
    const add = control.querySelector<HTMLButtonElement>('[data-cart-action="add"]')!;
    const addLabel = add.textContent;
    let itemId = '';
    control.setAttribute('aria-describedby', status.id);

    const syncControl = () => {
      syncPurchaseControl(control, itemId);
      const needsOptions = mobilePurchase.matches && !itemId && !!minimum;
      if (needsOptions) add.disabled = false;
      add.textContent = needsOptions ? 'انتخاب گزینه‌ها' : addLabel;
    };
    add.addEventListener('click', () => {
      if (!itemId && minimum) guideToOptions(controls);
    });
    mobilePurchase.addEventListener('change', syncControl);

    const update = (changeUrl = true): void => {
      const selection: VariationSelection = Object.fromEntries(inputs.filter((input) => input.checked)
        .map((input) => [input.dataset.variationAttribute ?? '', input.value] as const));
      const result = resolveVariation(attributes, variations, selection);
      const selected = 'variation' in result ? result.variation : undefined;
      const offer = result.state === 'available' ? result.variation : undefined;

      itemId = offer ? cartItemId(productId, offer.id) : '';
      syncControl();
      if (error) error.textContent = '';
      reset.disabled = !inputs.some((input) => input.checked);
      price.innerHTML = renderOfferPrice(offer ?? minimum, !offer);
      status.dataset.state = minimum ? result.state : 'unavailable';
      if (!minimum) {
        status.textContent = 'این محصول در حال حاضر موجود نیست.';
      } else if (result.state === 'missing') {
        const labels = attributes.filter(({ id }) => result.missing.includes(id)).map(({ label }) => label);
        status.textContent = `${labels.join(' و ')} را انتخاب کنید.`;
      } else if (result.state === 'available') {
        status.textContent = 'موجود در انبار';
      } else {
        status.textContent = 'این ترکیب موجود نیست. گزینهٔ دیگری انتخاب کنید.';
      }

      // Keep incompatible radios operable so a customer can change either choice first.
      for (const input of inputs) {
        const possible = available.some(({ options }) => attributes.every(({ id }) => {
          const choice = id === input.dataset.variationAttribute ? input.value : selection[id];
          return !choice || options[id] === choice;
        }));
        input.closest('label')?.toggleAttribute('data-unavailable', !possible);
        const hint = input.closest('label')?.querySelector<HTMLElement>('[data-unavailable-label]');
        if (hint) hint.hidden = possible;
      }

      if (gallery) {
        const index = variations.find(({ id }) => id === selected?.id)?.imageIndex;
        selectGalleryImage(gallery, index !== undefined && index >= 0 ? index : 0);
      }
      if (changeUrl) {
        const url = new URL(location.href);
        if (selected) url.searchParams.set('variation', String(selected.id));
        else url.searchParams.delete('variation');
        if (url.href !== location.href) history.replaceState(history.state, '', url);
      }
    };

    const variationId = new URL(location.href).searchParams.get('variation');
    const initial = variations.find(({ id }) => String(id) === variationId);
    for (const input of inputs) {
      const attribute = attributes.find(({ id }) => id === input.dataset.variationAttribute);
      input.checked = !!attribute && initial?.options[attribute.id] === input.value;
    }
    preview.addEventListener('change', (event) => {
      if (event.target instanceof HTMLInputElement && inputs.includes(event.target)) update();
    });
    reset.addEventListener('click', () => {
      inputs.forEach((input) => { input.checked = false; });
      update();
      inputs[0]?.focus();
    });
    update(false);
    controls.forEach((fieldset) => { fieldset.disabled = false; });
    watchCart(syncControl);
    initializePurchaseBar(root);
  });
}
