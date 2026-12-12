import { escapeHtml } from "../common/html.ts";
import { renderIconButton } from "../common/icon-button.ts";
import type { NavigationItem } from "../../types/navigation.ts";

export function renderHeader(navigation: readonly NavigationItem[]): string {
  const links = navigation
    .map(
      ({ label, href, current }) =>
        `<li><a href="${escapeHtml(href)}"${current ? ' aria-current="page"' : ""}>${escapeHtml(label)}</a></li>`,
    )
    .join("\n");

  return `<header class="site-header bg-header">
    <div class="container flex min-h-header items-center gap-15 py-3.5">
      <a href="./" class="shrink-0" aria-label="سکرت هوم — صفحه اصلی">
        <img src="%BASE_URL%assets/images/logo.webp" width="192" height="64" class="h-brand w-auto" alt="سکرت هوم — Secret Home" />
      </a>
      <nav class="shrink-0" aria-label="ناوبری اصلی">
        <ul class="flex items-center gap-4 whitespace-nowrap text-navigation font-medium leading-6">
          ${links}
        </ul>
      </nav>
      <div class="ms-auto flex shrink-0 items-center gap-2" role="group" aria-label="امکانات فروشگاه">
        ${renderIconButton({ label: "جستجو", icon: "search", size: "compact" })}
        ${renderIconButton({ label: "حساب کاربری", icon: "profile", size: "compact" })}
        ${renderIconButton({ label: "سبد خرید", icon: "cart", badge: true, size: "compact" })}
      </div>
    </div>
  </header>`;
}
