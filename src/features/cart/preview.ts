import { formatToman } from '../../components/common/format.ts';
import { renderCartItem } from '../../components/cart/cart-item.ts';
import { calculatePreviewTotal } from './preview-total.ts';
import { readCartCatalog } from './items.ts';
import { watchCart } from './store.ts';
import { bindPurchaseControls, syncPurchaseControl } from './purchase-control.ts';

export function initializeCartPreview(): void {
  const root = document.querySelector<HTMLElement>('[data-cart-preview]');
  if (!root || root.hasAttribute('data-cart-ready')) return;

  const content = root.querySelector<HTMLElement>('[data-cart-content]');
  const list = root.querySelector<HTMLUListElement>('[data-cart-catalog]');
  const empty = root.querySelector<HTMLElement>('[data-cart-empty]');
  const emptyHeading = root.querySelector<HTMLElement>('[data-cart-empty-heading]');
  const totalOutput = root.querySelector<HTMLOutputElement>('[data-summary-total]');
  const status = root.querySelector<HTMLElement>('[data-cart-status]');
  const couponFeedback = root.querySelector<HTMLElement>('[data-coupon-feedback]');
  if (!content || !list || !empty || !totalOutput || !status) return;

  const resolveItems = readCartCatalog(list);
  bindPurchaseControls(root);
  watchCart((quantities) => {
    const items = resolveItems(quantities);
    const total = calculatePreviewTotal(items);
    const rows = Array.from(list.querySelectorAll<HTMLElement>('[data-cart-item]'));
    const focusedIndex = rows.findIndex((row) => row.contains(document.activeElement));
    const removedFocus = focusedIndex >= 0 && !quantities[rows[focusedIndex].dataset.cartItem!];

    // Keep the touched buttons mounted across consecutive presses.
    for (const row of rows) {
      if (!quantities[row.dataset.cartItem!]) row.remove();
    }
    for (const item of items) {
      let row = rows.find((entry) => entry.dataset.cartItem === item.id);
      if (!row) {
        list.insertAdjacentHTML('beforeend', renderCartItem(item));
        row = list.lastElementChild as HTMLElement;
      }
      syncPurchaseControl(row.querySelector<HTMLElement>('[data-purchase]')!, item.id);
    }
    totalOutput.value = formatToman(total);
    content.hidden = !items.length;
    empty.hidden = !!items.length;
    if (removedFocus) {
      const next = list.children[Math.min(focusedIndex, items.length - 1)];
      (next?.querySelector<HTMLButtonElement>('[data-cart-action="decrease"]') ?? emptyHeading)?.focus();
    }
    if (root.hasAttribute('data-cart-ready')) {
      status.textContent = items.length ? `قیمت کل ${formatToman(total)}` : 'سبد خرید شما خالی است.';
    }
  });

  root.querySelector<HTMLFormElement>('[data-coupon-form]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = 'کد تخفیف در این پیش‌نمایش اعمال نمی‌شود.';
    if (couponFeedback) {
      couponFeedback.textContent = message;
      couponFeedback.hidden = false;
    }
    status.textContent = message;
  });
  root.querySelectorAll<HTMLFieldSetElement>('[data-cart-controls]').forEach((fieldset) => { fieldset.disabled = false; });
  root.setAttribute('data-cart-ready', '');
}
