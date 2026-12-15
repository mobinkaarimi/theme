import { escapeHtml } from './html.ts';
import { formatToman } from './format.ts';

export function renderSummaryTotal(id: string, label: string, amount: number): string {
  return `<dl class="my-6">
    <dt id="${escapeHtml(id)}-label" class="text-lg font-medium leading-8">${escapeHtml(label)}</dt>
    <dd class="mt-3">
      <output id="${escapeHtml(id)}" class="block text-xl font-medium leading-8" aria-labelledby="${escapeHtml(id)}-label" aria-live="off" data-summary-total>${formatToman(amount)}</output>
    </dd>
  </dl>`;
}
