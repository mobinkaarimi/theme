import { renderAddressCard } from './address-card.ts';
import type { AccountAddress } from '../../types/account.ts';

export function renderAddressList(addresses: readonly AccountAddress[]): string {
  return `<div data-address-list>
    <div class="mb-6 flex flex-wrap items-start justify-between gap-4">
      <p class="max-w-prose text-sm leading-7 text-card-muted">انتخاب پیش‌فرض و حذف فقط در همین صفحه نمایش داده می‌شوند و به صفحات دیگر منتقل نمی‌شوند؛ با بازخوانی، داده‌های نمونه دوباره نمایش داده می‌شوند.</p>
      <a href="%BASE_URL%my-account/addresses/new/" class="card-action inline-block shrink-0 rounded-md bg-ink px-4 py-2 text-sm leading-6 text-white">افزودن آدرس جدید</a>
    </div>
    <ul class="grid gap-6 xl:grid-cols-2" aria-label="نشانی‌های نمونه" data-address-cards>
      ${addresses.map((address) => `<li class="min-w-0" data-address-entry>${renderAddressCard(address)}</li>`).join('\n')}
    </ul>
    <section class="rounded-card bg-header px-6 py-10 text-center" aria-labelledby="addresses-empty-heading" data-address-empty${addresses.length ? ' hidden' : ''}>
      <h2 id="addresses-empty-heading" class="text-lg font-medium leading-8" tabindex="-1">نشانی‌ای برای نمایش وجود ندارد.</h2>
      <p class="mt-3 text-sm leading-7 text-card-muted">برای مشاهدهٔ فرم نمونه، «افزودن آدرس جدید» را انتخاب کنید.</p>
    </section>
    <p class="mt-4 text-sm leading-7 text-card-accent" role="status" aria-live="polite" aria-atomic="true" data-address-list-status></p>
    <noscript><p class="mt-4 text-sm leading-7 text-card-muted">برای انتخاب پیش‌فرض یا حذف آزمایشی، جاوااسکریپت را فعال کنید. لینک‌های افزودن و ویرایش در دسترس‌اند.</p></noscript>
    <dialog class="m-auto w-[calc(100%_-_2rem)] max-w-md rounded-card border border-card-border/20 bg-header p-6 text-ink backdrop:bg-ink/30" aria-labelledby="address-remove-heading" aria-describedby="address-remove-name address-remove-description" data-address-remove-dialog>
      <h2 id="address-remove-heading" class="text-lg font-semibold leading-8">حذف نشانی از پیش‌نمایش؟</h2>
      <p id="address-remove-name" class="mt-3 text-sm font-medium leading-7" data-address-remove-name></p>
      <p id="address-remove-description" class="mt-2 text-sm leading-7 text-card-muted">این حذف فقط نمایش همین صفحه را تغییر می‌دهد؛ نشانی ذخیره‌شده‌ای حذف نمی‌شود و با بازخوانی، دادهٔ نمونه برمی‌گردد.</p>
      <form method="dialog" class="mt-6 flex flex-wrap gap-3">
        <button type="submit" value="cancel" autofocus class="min-h-10 rounded-md border border-card-border/30 bg-white px-4 py-2 text-sm leading-6">انصراف</button>
        <button type="submit" value="remove" class="card-action rounded-md bg-ink px-4 py-2 text-sm leading-6 text-white">حذف در پیش‌نمایش</button>
      </form>
    </dialog>
  </div>`;
}
