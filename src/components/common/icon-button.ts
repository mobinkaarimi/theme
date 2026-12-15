import { escapeHtml } from './html.ts';

interface IconButtonOptions {
  label: string;
  icon: 'search' | 'profile' | 'cart';
  badge?: boolean;
  size?: 'default' | 'compact';
  href?: string;
}

export function renderIconButton({ label, icon, badge = false, size = 'default', href }: IconButtonOptions): string {
  const compact = size === 'compact';
  const iconSize = compact ? 22 : 24;
  const tag = href ? 'a' : 'button';
  const action = href ? `href="${escapeHtml(href)}"` : 'type="button"';

  return `<${tag} ${action} class="relative flex ${compact ? 'size-9.5' : 'size-10.5'} shrink-0 items-center justify-center rounded-full bg-white" aria-label="${escapeHtml(label)}">
    <img src="%BASE_URL%assets/svg/${icon}.svg" width="${iconSize}" height="${iconSize}" class="${compact ? 'size-5.5' : 'size-6'} object-contain" alt="" />
    ${badge ? `<span aria-hidden="true" data-cart-badge hidden class="absolute -start-0.5 -bottom-0.5 flex ${compact ? 'size-3' : 'size-4'} items-center justify-center rounded-full bg-cart-badge"><span class="h-px w-1.5 bg-white"></span></span>` : ''}
  </${tag}>`;
}
