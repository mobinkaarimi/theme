import { escapeHtml } from './html.ts';

export function renderSectionHeading(text: string, id: string): string {
  return `<h2 id="${escapeHtml(id)}" class="scroll-mt-5 text-start text-lg font-semibold leading-7 lg:mb-6 lg:text-xl lg:font-medium">${escapeHtml(text)}</h2>`;
}
