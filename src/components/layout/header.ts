import { escapeHtml } from "../common/html.ts";
import { renderIconButton } from "../common/icon-button.ts";
import { cart, login } from "../../data/navigation.ts";
import type { NavigationItem } from "../../types/navigation.ts";

export function renderHeader(navigation: readonly NavigationItem[]): string {
  const links = navigation
    .map(
      ({ label, href, current }) =>
        `<li><a href="${escapeHtml(href)}"${current ? ' aria-current="page"' : ""}>${escapeHtml(label)}</a></li>`,
    )
    .join("\n");

  return `<header class="site-header bg-header">
    <div class="container flex items-center justify-center py-2.5 lg:min-h-header lg:justify-start lg:gap-15 lg:py-3.5">
      <a href="%BASE_URL%" class="shrink-0" aria-label="سکرت هوم — صفحه اصلی">
        <img src="%BASE_URL%assets/images/logo.webp" width="192" height="64" class="h-10 w-auto lg:h-brand" alt="سکرت هوم — Secret Home" />
      </a>
      <nav class="hidden shrink-0 lg:block" aria-label="ناوبری اصلی">
        <ul class="flex items-center gap-4 whitespace-nowrap text-navigation font-medium leading-6">
          ${links}
        </ul>
      </nav>
      <div class="ms-auto hidden shrink-0 items-center gap-2 lg:flex" role="group" aria-label="امکانات فروشگاه">
        ${renderIconButton({ label: "جستجو", icon: "search", size: "compact" })}
        ${renderIconButton({ label: "حساب کاربری", icon: "profile", size: "compact", href: login.href })}
        ${renderIconButton({ label: cart.label, icon: "cart", badge: true, size: "compact", href: cart.href })}
      </div>
    </div>
  </header>`;
}
