import { normalizeDigits } from '../../components/common/format.ts';
import { setFormFieldError, validateFormField } from '../../components/common/form-validation.ts';
import type { ValidatedField } from '../../components/common/form-validation.ts';

export function initializeAccountFormsPreview(): void {
  document.querySelectorAll<HTMLFormElement>('[data-account-form]').forEach((form) => {
    if (form.hasAttribute('data-account-form-ready')) return;
    const controls = form.querySelector<HTMLFieldSetElement>('[data-account-controls]');
    const save = form.querySelector<HTMLButtonElement>('[data-account-save]');
    const feedback = form.querySelector<HTMLElement>('[data-account-feedback]');
    if (!controls || !save || !feedback) return;
    const fields = Array.from(form.querySelectorAll<ValidatedField>('[data-validate-field]'));
    const isProfile = form.dataset.accountForm === 'profile';
    const phone = form.querySelector<HTMLInputElement>('input[type="tel"]');
    const phoneNote = form.querySelector<HTMLElement>('[data-profile-phone-note]');

    const phoneChanged = (): boolean => Boolean(phone
      && normalizeDigits(phone.value.trim()) !== normalizeDigits(phone.defaultValue.trim()));
    const updatePhoneNotice = (): void => {
      if (!phoneNote) return;
      const message = phoneChanged()
        ? 'شمارهٔ جدید هنوز تأیید نشده است؛ فعال‌شدن تغییر شماره در نسخهٔ واقعی نیازمند تأیید OTP خواهد بود.'
        : 'شمارهٔ نمونه ساختگی و تأییدنشده است. تغییر شماره در آینده به کد تأیید نیاز دارد.';
      if (phoneNote.textContent !== message) phoneNote.textContent = message;
    };

    // Install prevention before enabling controls. Only DOM values/native validity
    // are inspected; no FormData, request, URL serialization or storage is used.
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      fields.forEach((field) => validateFormField(field, true));
      feedback.textContent = '';
      if (!form.reportValidity()) return;
      updatePhoneNotice();
      feedback.textContent = isProfile && phoneChanged()
        ? 'بررسی اولیه انجام شد. تغییر شماره به تأیید OTP آینده نیاز دارد؛ شماره تأیید یا ذخیره نشده و سایر اطلاعات نیز ذخیره نشده‌اند.'
        : isProfile
          ? 'فرم اطلاعات حساب معتبر است؛ هیچ تغییری ذخیره یا به پیشخوان و صفحات دیگر منتقل نشده است.'
          : 'فرم نشانی معتبر است؛ نشانی و انتخاب پیش‌فرض فقط در همین فرم دیده می‌شوند و در فهرست نشانی‌ها یا صفحات دیگر ذخیره نمی‌شوند.';
      feedback.focus({ preventScroll: true });
    });
    form.addEventListener('invalid', (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) validateFormField(event.target, true);
    }, true);
    form.addEventListener('input', (event) => {
      const field = event.target;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) || !field.hasAttribute('data-validate-field')) return;
      feedback.textContent = '';
      validateFormField(field, field.hasAttribute('aria-invalid'));
      if (isProfile && field === phone) updatePhoneNotice();
    });
    window.addEventListener('pagehide', () => {
      // Restore only the fictional build-rendered defaults, clearing user input.
      form.reset();
      fields.forEach((field) => setFormFieldError(field, ''));
      feedback.textContent = '';
      updatePhoneNotice();
    });
    controls.disabled = false;
    save.disabled = false;
    form.setAttribute('data-account-form-ready', '');
  });
}
