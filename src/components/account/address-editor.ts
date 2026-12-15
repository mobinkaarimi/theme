import { escapeHtml } from '../common/html.ts';
import { renderAddressForm } from '../common/address-form.ts';
import type { AccountAddress } from '../../types/account.ts';

export function renderAddressEditor(address?: AccountAddress): string {
  return `<p id="account-address-notice" class="mb-5 text-sm leading-7 text-card-muted">این فرم فقط ورودی‌ها را بررسی می‌کند؛ نشانی یا انتخاب پیش‌فرض ذخیره نمی‌شود و به فهرست نشانی‌ها یا صفحات دیگر منتقل نمی‌شود.</p>
    <noscript><p class="mb-5 text-sm leading-7 text-card-accent">برای استفاده از فرم پیش‌نمایش، جاوااسکریپت را فعال کنید. فرم غیرفعال است و اطلاعاتی ارسال نمی‌شود.</p></noscript>
    <form method="post" action="${escapeHtml(address?.editUrl ?? '%BASE_URL%my-account/addresses/new/')}" aria-describedby="account-address-notice" data-account-form="address">
      <fieldset disabled class="min-w-0" data-account-controls>
        <legend class="sr-only">${address ? 'ویرایش نشانی نمونه' : 'افزودن نشانی نمونه'}</legend>
        ${renderAddressForm('account-address', { values: address, heading: 'مشخصات گیرنده و نشانی' })}
        <label class="mt-5 flex cursor-pointer items-start gap-2 text-sm leading-7">
          <input type="checkbox" name="is_default"${address?.isDefault ? ' checked' : ''} class="mt-1.5 size-4 shrink-0 accent-card-accent" />
          <span>انتخاب به‌عنوان نشانی پیش‌فرض در پیش‌نمایش فرم</span>
        </label>
        <button type="submit" disabled class="card-action mt-6 rounded-md bg-ink px-5 py-3 text-base leading-6 text-white disabled:cursor-default" data-account-save>${address ? 'ذخیره تغییرات نشانی' : 'ذخیره آدرس جدید'}</button>
      </fieldset>
      <p class="mt-4 text-sm leading-7 text-card-accent" role="status" aria-live="polite" aria-atomic="true" tabindex="-1" data-account-feedback></p>
    </form>
    <a href="%BASE_URL%my-account/addresses/" class="mt-6 inline-block text-sm text-card-accent underline underline-offset-4">بازگشت به آدرس‌های من</a>`;
}
