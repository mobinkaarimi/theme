import { escapeHtml } from '../common/html.ts';
import { formatPersianNumber } from '../common/format.ts';
import { renderFormField } from '../common/form-field.ts';
import type { AuthPreviewConfig } from '../../types/auth.ts';

export function renderAuthPanel(config: AuthPreviewConfig): string {
  return `<section class="mx-auto max-w-md rounded-card border border-card-border/20 bg-header p-5 sm:p-8" aria-labelledby="auth-heading"
    data-auth-preview data-demo-code="${escapeHtml(config.demoCode)}" data-resend-seconds="${config.resendCooldownSeconds}" data-code-lifetime="${config.codeLifetimeSeconds}" data-loading-delay="${config.loadingDelayMs}" data-require-profile="${config.requireProfileCompletion}" data-account-preview-url="%BASE_URL%my-account/">
    <h1 id="auth-heading" class="text-xl font-semibold leading-9 sm:text-2xl">ورود و ثبت‌نام</h1>
    <p class="mb-6 mt-3 text-sm leading-7 text-card-muted">این مسیر فقط پیش‌نمایش است؛ پیامکی ارسال نمی‌شود و حساب یا نشست ورود واقعی ایجاد نمی‌شود.</p>
    <p class="mb-6 rounded-xl border border-card-border/20 bg-white px-4 py-3 text-sm leading-7">
      کد آزمایشی: <bdi dir="ltr" class="font-semibold">${escapeHtml(config.demoCode)}</bdi>
      <span class="block text-xs leading-6 text-card-muted">اعتبار کد ${formatPersianNumber(config.codeLifetimeSeconds)} ثانیه و فاصلهٔ ارسال دوباره ${formatPersianNumber(config.resendCooldownSeconds)} ثانیه است.</span>
    </p>
    <noscript><p class="mb-5 text-sm leading-7 text-card-accent">برای استفاده از مراحل آزمایشی، جاوااسکریپت را فعال کنید. فرم غیرفعال است و اطلاعاتی ارسال نمی‌شود.</p></noscript>

    <section data-auth-step="phone" aria-labelledby="auth-phone-heading">
      <h2 id="auth-phone-heading" class="mb-4 text-base font-medium leading-7">شماره موبایل خود را وارد کنید</h2>
      <form method="post" action="%BASE_URL%login/" data-auth-form="phone" aria-labelledby="auth-phone-heading">
        <fieldset disabled class="min-w-0" data-auth-controls>
          <legend class="sr-only">ورود با شماره موبایل</legend>
          ${renderFormField({
            id: 'auth-phone', label: 'شماره موبایل', type: 'tel', autocomplete: 'tel-national', inputmode: 'numeric', required: true,
            pattern: '[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}', hint: 'شمارهٔ ۱۱ رقمی با ۰۹، بدون فاصله وارد کنید.',
            message: 'شماره موبایل معتبر با ۰۹ و در ۱۱ رقم وارد کنید.',
          })}
          <button type="submit" disabled class="card-action mt-6 w-full rounded-md bg-ink px-4 py-3 text-base leading-6 text-white disabled:cursor-wait disabled:opacity-60" data-auth-submit>دریافت کد آزمایشی</button>
        </fieldset>
      </form>
    </section>

    <section data-auth-step="otp" aria-labelledby="auth-otp-heading" hidden>
      <h2 id="auth-otp-heading" class="mb-2 text-base font-medium leading-7">کد تأیید را وارد کنید</h2>
      <form method="post" action="%BASE_URL%login/" data-auth-form="otp" aria-labelledby="auth-otp-heading">
        <fieldset disabled class="min-w-0" data-auth-controls>
          <legend class="sr-only">بررسی کد آزمایشی</legend>
          <p class="mb-4 text-sm leading-7 text-card-muted">شمارهٔ واردشده: <bdi dir="ltr" data-auth-phone></bdi>
            <button type="button" class="ms-2 text-card-accent underline underline-offset-4" data-auth-edit>ویرایش شماره</button>
          </p>
          <div class="auth-code">
            ${renderFormField({
              id: 'auth-code', label: 'کد تأیید', autocomplete: 'one-time-code', inputmode: 'numeric', required: true,
              pattern: `[0-9۰-۹٠-٩]{${config.demoCode.length}}`, maxLength: config.demoCode.length,
              hint: `کد ${formatPersianNumber(config.demoCode.length)} رقمی آزمایشی بالا را وارد کنید.`, message: `کد تأیید باید ${formatPersianNumber(config.demoCode.length)} رقم باشد.`,
            })}
          </div>
          <button type="submit" disabled class="card-action mt-6 w-full rounded-md bg-ink px-4 py-3 text-base leading-6 text-white disabled:cursor-wait disabled:opacity-60" data-auth-submit>تأیید کد آزمایشی</button>
          <button type="button" disabled class="mt-4 min-h-10 w-full rounded-md text-sm leading-6 text-card-accent disabled:cursor-default disabled:text-card-muted" data-auth-resend>ارسال دوبارهٔ کد</button>
          <p class="text-center text-xs leading-6 text-card-muted" aria-live="off" data-auth-countdown></p>
        </fieldset>
      </form>
    </section>

    <section data-auth-step="profile" aria-labelledby="auth-profile-heading" hidden>
      <h2 id="auth-profile-heading" class="mb-2 text-base font-medium leading-7">تکمیل اطلاعات نخستین ورود</h2>
      <p class="mb-4 text-sm leading-7 text-card-muted">برای نمایش مرحلهٔ ثبت‌نام، نام و نام خانوادگی را وارد کنید؛ اطلاعات ذخیره نمی‌شود.</p>
      <form method="post" action="%BASE_URL%login/" data-auth-form="profile" aria-labelledby="auth-profile-heading">
        <fieldset disabled class="min-w-0" data-auth-controls>
          <legend class="sr-only">نام و نام خانوادگی</legend>
          <div class="grid gap-5 sm:grid-cols-2">
            ${renderFormField({ id: 'auth-first-name', label: 'نام', autocomplete: 'given-name', required: true })}
            ${renderFormField({ id: 'auth-last-name', label: 'نام خانوادگی', autocomplete: 'family-name', required: true })}
          </div>
          <button type="submit" disabled class="card-action mt-6 w-full rounded-md bg-ink px-4 py-3 text-base leading-6 text-white disabled:cursor-wait disabled:opacity-60" data-auth-submit>تکمیل پیش‌نمایش</button>
        </fieldset>
      </form>
    </section>

    <section data-auth-step="complete" aria-labelledby="auth-complete-heading" hidden>
      <h2 id="auth-complete-heading" class="text-lg font-semibold leading-8" tabindex="-1">ورود آزمایشی تکمیل شد</h2>
      <p class="mt-3 text-sm leading-7 text-card-muted">پیشخوان عمومی نمونه با اطلاعات ساختگی نمایش داده می‌شود؛ حسابی ساخته نشده و وارد حساب واقعی نشده‌اید.</p>
      <a href="%BASE_URL%my-account/" class="card-action mt-6 block rounded-md bg-ink px-4 py-3 text-center text-base leading-6 text-white">مشاهده پیشخوان نمونه</a>
      <button type="button" class="mt-4 min-h-10 w-full text-sm text-card-accent underline underline-offset-4" data-auth-restart>شروع دوبارهٔ پیش‌نمایش</button>
    </section>
    <p class="mt-4 text-sm leading-7 text-card-accent" role="status" aria-live="polite" aria-atomic="true" data-auth-status></p>
  </section>`;
}
