import { escapeHtml } from '../common/html.ts';
import type { AccountAddress } from '../../types/account.ts';

export function renderAddressCard(address: AccountAddress): string {
  const name = `${address.firstName} ${address.lastName}`;
  return `<article class="flex h-full min-w-0 flex-col rounded-card border border-card-border/20 bg-white p-5" aria-labelledby="address-${address.id}-heading">
    <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
      <h2 id="address-${address.id}-heading" class="text-lg font-medium leading-8" data-address-recipient>${escapeHtml(name)}</h2>
      <span class="rounded-full bg-shop-panel px-3 py-1 text-xs leading-6 text-card-accent" data-address-default-badge${address.isDefault ? '' : ' hidden'}>نشانی پیش‌فرض</span>
    </div>
    <address class="text-sm not-italic leading-8">
      <p>موبایل ساختگی: <bdi dir="ltr">${escapeHtml(address.phone)}</bdi></p>
      <p>${escapeHtml(`${address.province}، ${address.city}`)}</p>
      <p>${escapeHtml(address.address)}</p><p>${escapeHtml(address.building)}</p>
      <p>کد پستی: <bdi dir="ltr">${escapeHtml(address.postalCode)}</bdi></p>
    </address>
    <div class="mt-auto pt-5">
      <label class="flex cursor-pointer items-start gap-2 text-sm leading-7 text-card-accent">
        <input type="radio" name="default_address" value="${address.id}"${address.isDefault ? ' checked' : ''} disabled class="mt-1.5 size-4 shrink-0 accent-card-accent" data-address-default aria-label="${escapeHtml(`انتخاب نشانی ${name} به‌عنوان پیش‌فرض`)}" />
        <span>انتخاب به‌عنوان نشانی پیش‌فرض</span>
      </label>
      <div class="mt-4 flex flex-wrap gap-3">
        <a href="${escapeHtml(address.editUrl)}" class="card-action inline-block rounded-md bg-ink px-4 py-2 text-sm leading-6 text-white" data-address-edit>ویرایش</a>
        <button type="button" disabled class="min-h-10 rounded-md border border-status-failure/30 px-4 py-2 text-sm leading-6 text-status-failure disabled:cursor-default" aria-label="${escapeHtml(`حذف نشانی ${name}`)}" data-address-remove>حذف</button>
      </div>
    </div>
  </article>`;
}
