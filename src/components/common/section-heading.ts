import { escapeHtml } from './html.ts';

export function renderSectionHeading(text: string, id: string): string {
  return `<h2 id="${escapeHtml(id)}" class="mb-6 text-start text-xl font-medium leading-7">${escapeHtml(text)}</h2>`;
}
