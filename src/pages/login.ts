import { renderAuthPanel } from '../components/auth/auth-panel.ts';
import { authPreviewConfig } from '../data/auth.ts';

export function renderLoginPage(): string {
  return `<div class="container py-12 lg:py-16">${renderAuthPanel(authPreviewConfig)}</div>`;
}
