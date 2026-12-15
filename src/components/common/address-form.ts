import { escapeHtml } from './html.ts';
import { renderFormField } from './form-field.ts';
import type { AddressValues } from '../../types/address.ts';

interface AddressFormOptions {
  readonly values?: Partial<AddressValues>;
  readonly heading?: string;
}

// This fragment has no form owner, submit action, data source, or checkout state.
// The containing checkout/account form owns submission and validation behavior.
export function renderAddressForm(idPrefix: string, { values = {}, heading = 'اطلاعات مشتری و نشانی' }: AddressFormOptions = {}): string {
  return `<section class="min-w-0 rounded-card border border-card-border/30 bg-white p-5 sm:p-6" aria-labelledby="${escapeHtml(idPrefix)}-heading">
    <h2 id="${escapeHtml(idPrefix)}-heading" class="text-lg font-semibold leading-8">${escapeHtml(heading)}</h2>
    <p class="mb-6 mt-2 text-sm leading-6 text-card-muted">فیلدهای ستاره‌دار الزامی‌اند.</p>
    <div class="grid gap-x-6 gap-y-5 sm:grid-cols-2">
      ${renderFormField({ id: `${idPrefix}-first-name`, label: 'نام', autocomplete: 'given-name', required: true, value: values.firstName })}
      ${renderFormField({ id: `${idPrefix}-last-name`, label: 'نام خانوادگی', autocomplete: 'family-name', required: true, value: values.lastName })}
      ${renderFormField({
        id: `${idPrefix}-mobile`, label: 'شماره موبایل', type: 'tel', autocomplete: 'tel-national', inputmode: 'numeric', required: true,
        pattern: '[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}', hint: 'شمارهٔ ۱۱ رقمی با ۰۹، مانند ۰۹۱۲۳۴۵۶۷۸۹.',
        message: 'شماره موبایل را با ۰۹ و در ۱۱ رقم، بدون فاصله وارد کنید.',
        value: values.phone,
      })}
      ${renderFormField({ id: `${idPrefix}-email`, label: 'ایمیل', type: 'email', autocomplete: 'email', value: values.email })}
      ${renderFormField({ id: `${idPrefix}-province`, label: 'استان', autocomplete: 'address-level1', required: true, value: values.province })}
      ${renderFormField({ id: `${idPrefix}-city`, label: 'شهر', autocomplete: 'address-level2', required: true, value: values.city })}
      ${renderFormField({ id: `${idPrefix}-street`, label: 'آدرس کامل', type: 'textarea', autocomplete: 'address-line1', required: true, value: values.address })}
      ${renderFormField({
        id: `${idPrefix}-postal-code`, label: 'کد پستی', autocomplete: 'postal-code', inputmode: 'numeric', required: true,
        pattern: '[0-9۰-۹٠-٩]{10}', hint: 'کد پستی ۱۰ رقمی، بدون فاصله یا خط تیره.', message: 'کد پستی را در ۱۰ رقم، بدون فاصله یا خط تیره وارد کنید.',
        value: values.postalCode,
      })}
      ${renderFormField({ id: `${idPrefix}-building`, label: 'پلاک و واحد', autocomplete: 'address-line2', required: true, value: values.building })}
    </div>
  </section>`;
}
