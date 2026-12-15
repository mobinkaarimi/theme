import { escapeHtml } from '../common/html.ts';
import type { FooterNavigation, NavigationItem } from '../../types/navigation.ts';

function renderFooterLink({ label, href, current }: NavigationItem): string {
  return `<li>
    <a href="${escapeHtml(href)}" class="inline-block py-1.5 transition-colors hover:text-accent focus-visible:text-accent motion-reduce:transition-none sm:py-1"${current ? ' aria-current="page"' : ''}>${escapeHtml(label)}</a>
  </li>`;
}

export function renderFooter({ groups, instagram }: FooterNavigation): string {
  const navigation = groups.map(({ id, title, items }) => {
    const headingId = `footer-${escapeHtml(id)}`;
    const categories = id === 'categories';
    return `<nav aria-labelledby="${headingId}"${categories ? ' class="max-sm:col-span-2"' : ''}>
      <h2 id="${headingId}" class="text-base font-semibold leading-7 sm:text-lg">${escapeHtml(title)}</h2>
      <ul class="mt-1.5 grid gap-x-4 text-sm leading-6 text-header/80 sm:mt-3${categories ? ' max-sm:grid-cols-2' : ''}">
        ${items.map(renderFooterLink).join('\n')}
      </ul>
    </nav>`;
  }).join('\n');

  return `<footer class="site-footer bg-ink text-header">
    <div class="container">
      <div class="grid grid-cols-2 gap-x-4 gap-y-6 py-8 sm:gap-8 sm:py-10 lg:grid-cols-[20rem_auto_auto_auto] lg:justify-between lg:py-14">
        <div class="flex min-w-0 flex-col items-start gap-3 max-sm:col-span-2 sm:gap-4">
          <a href="%BASE_URL%" class="max-w-full" aria-label="سکرت هوم — صفحه اصلی">
            <img src="%BASE_URL%assets/images/logo.webp" width="192" height="64" class="h-auto w-32 brightness-0 invert sm:w-40" alt="سکرت هوم — Secret Home" loading="lazy" />
          </a>
          <p class="max-w-xs text-sm leading-7 text-pretty text-header/80">سکرت هوم، مجموعه‌ای از لوازم خانه و آشپزخانه برای تجربه‌ای زیباتر در زندگی روزمره.</p>
          <a href="${escapeHtml(instagram.href)}" class="inline-flex flex-wrap items-baseline gap-x-3 text-sm leading-6 text-accent transition-colors hover:text-header focus-visible:text-header motion-reduce:transition-none">
            اینستاگرام
            <bdi dir="ltr" class="font-medium tracking-wide">${escapeHtml(instagram.label)}</bdi>
          </a>
        </div>
        ${navigation}
      </div>
      <p class="border-t border-header/15 py-4 text-center text-xs leading-6 text-balance text-header/70 sm:py-5 sm:text-sm sm:text-header/65">
        تمام حقوق مادی و معنوی این وب‌سایت متعلق به سکرت هوم است.
      </p>
    </div>
  </footer>`;
}
