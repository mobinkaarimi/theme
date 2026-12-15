import { escapeHtml } from '../common/html.ts';

function icon(name: string, path: string): string {
  return `<svg class="purchase__${name}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
}

export function renderPurchaseControl(title: string): string {
  return `<div class="purchase" role="group" aria-label="${escapeHtml(`تعداد ${title} در سبد خرید`)}" data-purchase>
    <button type="button" class="purchase__add" data-cart-action="add" disabled>افزودن به سبد خرید</button>
    <div class="purchase__stepper" dir="rtl" inert>
      <button type="button" data-cart-action="increase" aria-label="افزایش تعداد" disabled>
        ${icon('plus', 'M5 12h14M12 5v14')}
      </button>
      <output aria-label="تعداد" aria-live="polite" aria-atomic="true"></output>
      <button type="button" data-cart-action="decrease" aria-label="کاهش تعداد" disabled>
        ${icon('minus', 'M5 12h14')}
        ${icon('trash', 'M3.5 6.5h17M9 6.5V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M5.5 6.5l.9 12.6a2 2 0 0 0 2 1.9h7.2a2 2 0 0 0 2-1.9l.9-12.6M10 10.5v6.5m4-6.5v6.5')}
      </button>
    </div>
  </div>`;
}
