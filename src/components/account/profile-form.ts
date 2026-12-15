import { renderFormField } from '../common/form-field.ts';
import type { MockCustomer } from '../../types/account.ts';

export function renderProfileForm(customer: MockCustomer): string {
  return `<p id="account-profile-notice" class="mb-5 text-sm leading-7 text-card-muted">ذخیره در این صفحه فقط پیش‌نمایش اعتبارسنجی است؛ اطلاعات شخصی ارسال یا ذخیره نمی‌شود و پیشخوان یا صفحات دیگر تغییر نمی‌کنند.</p>
    <noscript><p class="mb-5 text-sm leading-7 text-card-accent">برای استفاده از فرم پیش‌نمایش، جاوااسکریپت را فعال کنید. فرم غیرفعال است و اطلاعاتی ارسال نمی‌شود.</p></noscript>
    <form method="post" action="%BASE_URL%my-account/profile/" aria-describedby="account-profile-notice" data-account-form="profile">
      <fieldset disabled class="min-w-0 rounded-card border border-card-border/30 bg-white p-5 sm:p-6" data-account-controls>
        <legend class="sr-only">اطلاعات حساب نمونه</legend>
        <h2 class="mb-5 text-lg font-semibold leading-8">اطلاعات پایه</h2>
        <div class="grid gap-x-6 gap-y-5 sm:grid-cols-2">
          ${renderFormField({ id: 'account-first-name', label: 'نام', autocomplete: 'given-name', required: true, value: customer.firstName })}
          ${renderFormField({ id: 'account-last-name', label: 'نام خانوادگی', autocomplete: 'family-name', required: true, value: customer.lastName })}
          ${renderFormField({
            id: 'account-mobile', label: 'شماره موبایل', type: 'tel', autocomplete: 'tel-national', inputmode: 'numeric', required: true,
            pattern: '[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}', message: 'شماره موبایل را با ۰۹ و در ۱۱ رقم، بدون فاصله وارد کنید.',
            hint: 'تغییر شماره در نسخهٔ واقعی نیازمند تأیید OTP خواهد بود؛ این فرم هیچ شماره‌ای را تأیید نمی‌کند.', value: customer.phone,
          })}
          ${renderFormField({ id: 'account-email', label: 'ایمیل', type: 'email', autocomplete: 'email', value: customer.email })}
        </div>
        <p class="mt-5 rounded-xl bg-header px-4 py-3 text-sm leading-7 text-card-accent" role="status" aria-live="polite" data-profile-phone-note>شمارهٔ نمونه ساختگی و تأییدنشده است. تغییر شماره در آینده به کد تأیید نیاز دارد.</p>
        <button type="submit" disabled class="card-action mt-6 rounded-md bg-ink px-5 py-3 text-base leading-6 text-white disabled:cursor-default" data-account-save>ذخیره تغییرات</button>
      </fieldset>
      <p class="mt-4 text-sm leading-7 text-card-accent" role="status" aria-live="polite" aria-atomic="true" tabindex="-1" data-account-feedback></p>
    </form>`;
}
