import { escapeHtml } from '../common/html.ts';
import type { AccountNavigationItem, AccountSection } from '../../types/account.ts';

interface AccountLayoutOptions {
  readonly title: string;
  readonly navigation: readonly AccountNavigationItem[];
  readonly activeSection: AccountSection;
  readonly sectionIsParent?: boolean;
  readonly content: string;
}

// The shared document owns the single global Header; this is its account content layout.
export function renderAccountLayout({ title, navigation, activeSection, sectionIsParent = false, content }: AccountLayoutOptions): string {
  return `<div class="container grid items-start gap-6 py-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-8 lg:py-14">
    <aside class="min-w-0 rounded-card border border-card-border/20 bg-header p-4">
      <p class="mb-4 px-3 text-lg font-semibold leading-8">حساب کاربری</p>
      <nav aria-label="ناوبری حساب کاربری">
        <ul class="grid gap-1">
          ${navigation.map((item) => {
            const active = item.id === activeSection;
            const current = active ? ` aria-current="${sectionIsParent ? 'location' : 'page'}"` : '';
            return `<li>${item.href
              ? `<a href="${escapeHtml(item.href)}" class="block rounded-xl px-3 py-3 text-sm leading-6 ${active ? 'bg-shop-panel font-medium text-card-accent' : 'text-ink'}"${current}>${escapeHtml(item.label)}</a>`
              : `<span class="block rounded-xl px-3 py-3 text-sm leading-6 text-card-muted" aria-disabled="true">${escapeHtml(item.label)}<span class="mt-1 block text-xs leading-5">${escapeHtml(item.placeholder ?? 'پیش‌نمایش')}</span></span>`}</li>`;
          }).join('\n')}
        </ul>
      </nav>
    </aside>
    <div class="min-w-0">
      <h1 class="mb-5 text-2xl font-semibold leading-9">${escapeHtml(title)}</h1>
      <p class="mb-6 rounded-card bg-header px-5 py-4 text-sm leading-7 text-card-muted">این بخش پیش‌نمایش عمومی است؛ مشتری، نشانی‌ها و سفارش‌ها کاملاً ساختگی‌اند و ورود یا نشست واقعی ندارد. اطلاعات فرم ورود به این صفحه منتقل نمی‌شوند.</p>
      ${content}
    </div>
  </div>`;
}
