import { formatPersianNumber } from '../../components/common/format.ts';
import { cartQuantity, changeCart, getCartLimit } from './store.ts';

export function syncPurchaseControl(control: HTMLElement, id: string): void {
  const add = control.querySelector<HTMLButtonElement>('[data-cart-action="add"]')!;
  const stepper = control.querySelector<HTMLElement>('.purchase__stepper')!;
  const minus = control.querySelector<HTMLButtonElement>('[data-cart-action="decrease"]')!;
  const plus = control.querySelector<HTMLButtonElement>('[data-cart-action="increase"]')!;
  const output = control.querySelector('output')!;
  const quantity = cartQuantity(id);
  const limit = getCartLimit(id);
  const filled = quantity > 0;
  const focused = document.activeElement;
  const changedItem = control.dataset.cartId !== id;

  if (changedItem) control.removeAttribute('data-animate');
  control.dataset.cartId = id;
  control.toggleAttribute('data-filled', filled);
  if (filled) control.toggleAttribute('data-single', quantity === 1);
  add.disabled = filled || !limit;
  add.inert = filled;
  stepper.inert = !filled;
  minus.disabled = !filled;
  minus.setAttribute('aria-label', quantity === 1 ? 'حذف از سبد خرید' : 'کاهش تعداد');
  plus.disabled = !filled || quantity >= limit;
  plus.setAttribute('aria-label', filled && plus.disabled ? 'حداکثر تعداد مجاز' : 'افزایش تعداد');

  const value = formatPersianNumber(quantity);
  if (filled && output.value !== value) {
    if (!changedItem && output.value && control.hasAttribute('data-animate') &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      output.getAnimations().forEach((animation) => animation.cancel());
      output.animate([{ opacity: 0.58, transform: 'translateY(2px)' }, { opacity: 1, transform: 'none' }], 160);
    }
    output.value = value;
  }

  if (filled && focused === add) (plus.disabled ? minus : plus).focus({ preventScroll: true });
  else if (filled && focused === plus && plus.disabled) minus.focus({ preventScroll: true });
  else if (!filled && (focused === minus || focused === plus)) add.focus({ preventScroll: true });
}

export function bindPurchaseControls(root: HTMLElement): void {
  const error = root.querySelector<HTMLElement>('[data-cart-error]');
  root.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('[data-cart-action]');
    const control = button?.closest<HTMLElement>('[data-purchase]');
    const action = button?.dataset.cartAction;
    if (!control || !button || button.disabled || !control.dataset.cartId ||
        (action !== 'add' && action !== 'increase' && action !== 'decrease')) return;

    control.setAttribute('data-animate', '');
    const saved = changeCart(control.dataset.cartId, action);
    if (error) error.textContent = saved ? '' : 'سبد خرید به‌روز نشد. دسترسی به حافظهٔ مرورگر را بررسی کنید و دوباره تلاش کنید.';
  });
}
