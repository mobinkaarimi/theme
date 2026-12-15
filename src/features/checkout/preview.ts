import { watchCart } from '../cart/store.ts';
import { readCartCatalog } from '../cart/items.ts';
import { calculatePreviewTotal } from '../cart/preview-total.ts';
import { renderOrderItems } from '../../components/order/order-items.ts';
import { formatToman } from '../../components/common/format.ts';
import { calculateCheckoutTotals } from './preview-total.ts';
import { validateFormField as validateField } from '../../components/common/form-validation.ts';
import type { ValidatedField } from '../../components/common/form-validation.ts';

export function initializeCheckoutPreview(): void {
  const form = document.querySelector<HTMLFormElement>('[data-checkout-form]');
  if (!form || form.hasAttribute('data-checkout-ready')) return;
  const controls = form.querySelector<HTMLFieldSetElement>('[data-checkout-controls]');
  const submit = form.querySelector<HTMLButtonElement>('[data-checkout-submit]');
  const summary = form.querySelector<HTMLElement>('[data-order-summary]');
  const shippingOutput = form.querySelector<HTMLElement>('[data-checkout-shipping]');
  const totalOutput = form.querySelector<HTMLOutputElement>('[data-summary-total]');
  const feedback = form.querySelector<HTMLElement>('[data-checkout-feedback]');
  const status = form.querySelector<HTMLElement>('[data-checkout-status]');
  const successPreviewUrl = form.dataset.successPreviewUrl;
  if (!controls || !submit || !summary || !shippingOutput || !totalOutput || !feedback || !status || !successPreviewUrl) return;

  const empty = document.querySelector<HTMLElement>('[data-cart-empty]');
  const note = document.getElementById('checkout-preview-note');
  const list = summary.querySelector<HTMLElement>('[data-cart-catalog]');
  const subtotalOutput = summary.querySelector<HTMLElement>('[data-checkout-subtotal]');
  const discountOutput = summary.querySelector<HTMLElement>('[data-checkout-discount]');
  if (!empty || !note || !list || !subtotalOutput) return;
  const resolveItems = readCartCatalog(list);
  let subtotal = 0;

  const fields = Array.from(form.querySelectorAll<ValidatedField>('[data-validate-field]'));
  let attempted = false;

  const showPreview = (): void => {
    if (form.hidden) return;
    attempted = true;
    fields.forEach((field) => validateField(field, true));
    feedback.textContent = '';
    if (!form.reportValidity()) return;
    // Navigate to a fixed seeded example, without serializing fields, shipping
    // selections, or customer data. This does not create an order or verify payment.
    window.location.assign(successPreviewUrl);
  };

  const updateShipping = (announce: boolean): void => {
    const selected = form.querySelector<HTMLInputElement>('[data-shipping-method]:checked');
    if (!selected) return;
    const totals = calculateCheckoutTotals(
      subtotal, Number(selected.dataset.cost), Number(summary.dataset.discount),
    );
    if (discountOutput) discountOutput.textContent = formatToman(totals.discount);
    shippingOutput.textContent = formatToman(totals.shipping);
    totalOutput.value = formatToman(totals.total);
    if (announce) status.textContent = `هزینهٔ ارسال ${formatToman(totals.shipping)}؛ مبلغ قابل پرداخت ${formatToman(totals.total)}.`;
  };

  // These guards are installed before enabling any customer field. There is no
  // native submit button; without JS the entire fieldset and final action stay disabled.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    showPreview();
  });
  submit.addEventListener('click', showPreview);
  form.addEventListener('invalid', (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      validateField(event.target, true);
    }
  }, true);
  form.addEventListener('input', (event) => {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || !field.hasAttribute('data-validate-field')) return;
    feedback.textContent = '';
    const affected = field instanceof HTMLInputElement && field.type === 'radio'
      ? fields.filter((candidate) => candidate instanceof HTMLInputElement && candidate.type === 'radio' && candidate.name === field.name)
      : [field];
    affected.forEach((candidate) => validateField(candidate, attempted || candidate.hasAttribute('aria-invalid')));
  });
  form.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.hasAttribute('data-shipping-method')) updateShipping(true);
  });

  watchCart((quantities) => {
    const items = resolveItems(quantities);
    empty.hidden = items.length > 0;
    form.hidden = note.hidden = controls.disabled = submit.disabled = !items.length;
    subtotal = calculatePreviewTotal(items);
    subtotalOutput.textContent = formatToman(subtotal);
    list.innerHTML = renderOrderItems(items.map(({ title, options, image, url, quantity, unitPrice }) => ({
      title: [title, options].filter(Boolean).join('، '), image, url, quantity, lineTotal: unitPrice * quantity,
    })), import.meta.env.BASE_URL);
    updateShipping(false);
  });
  form.setAttribute('data-checkout-ready', '');
}
