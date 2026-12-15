import { formatPersianNumber, normalizeDigits } from '../../components/common/format.ts';
import { setFormFieldError, validateFormField } from '../../components/common/form-validation.ts';
import { checkDemoOtp, createDemoOtpWindow, demoSecondsRemaining } from './demo-otp.ts';
import type { DemoOtpWindow } from './demo-otp.ts';

type AuthStep = 'phone' | 'otp' | 'profile' | 'complete';
const expiredMessage = 'اعتبار کد آزمایشی تمام شده است؛ دوباره کد بگیرید.';

/** Page-local demonstration only. No SMS, account creation, storage or real session. */
export function initializeAuthPreview(): void {
  const root = document.querySelector<HTMLElement>('[data-auth-preview]');
  if (!root || root.hasAttribute('data-auth-ready')) return;
  const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-auth-step]'));
  const forms = Array.from(root.querySelectorAll<HTMLFormElement>('[data-auth-form]'));
  const phoneForm = forms.find((form) => form.dataset.authForm === 'phone');
  const otpForm = forms.find((form) => form.dataset.authForm === 'otp');
  const profileForm = forms.find((form) => form.dataset.authForm === 'profile');
  const phone = root.querySelector<HTMLInputElement>('#auth-phone');
  const code = root.querySelector<HTMLInputElement>('#auth-code');
  const phoneLabel = root.querySelector<HTMLElement>('[data-auth-phone]');
  const resend = root.querySelector<HTMLButtonElement>('[data-auth-resend]');
  const countdown = root.querySelector<HTMLElement>('[data-auth-countdown]');
  const status = root.querySelector<HTMLElement>('[data-auth-status]');
  const verify = otpForm?.querySelector<HTMLButtonElement>('[data-auth-submit]');
  const accountPreviewUrl = root.dataset.accountPreviewUrl;
  if (!phoneForm || !otpForm || !profileForm || !phone || !code || !phoneLabel || !resend || !countdown || !status || !verify || !accountPreviewUrl) return;
  const demoCode = root.dataset.demoCode ?? '';
  const lifetime = Number(root.dataset.codeLifetime);
  const cooldown = Number(root.dataset.resendSeconds);
  const loadingDelay = Number(root.dataset.loadingDelay);
  const requireProfile = root.dataset.requireProfile === 'true';
  const idleLabels = new Map(forms.map((form) => [form, form.querySelector('[data-auth-submit]')?.textContent ?? '']));
  let step: AuthStep = 'phone';
  let codeWindow: DemoOtpWindow | null = null;
  let ticker: number | undefined;
  let loadingTimer: number | undefined;
  let busy = false;
  let expirationShown = false;
  let wasCoolingDown = true;

  const stopCountdown = (): void => {
    if (ticker !== undefined) window.clearInterval(ticker);
    ticker = undefined;
  };

  const setStep = (next: AuthStep, focus = true): void => {
    step = next;
    if (next !== 'otp') {
      stopCountdown();
      codeWindow = null;
    }
    for (const section of sections) {
      const active = section.dataset.authStep === next;
      section.hidden = !active;
      const fieldset = section.querySelector<HTMLFieldSetElement>('[data-auth-controls]');
      const submit = section.querySelector<HTMLButtonElement>('[data-auth-submit]');
      if (fieldset) fieldset.disabled = !active;
      if (submit) submit.disabled = !active;
      if (active && focus) section.querySelector<HTMLElement>('input, [tabindex="-1"]')?.focus({ preventScroll: true });
    }
  };

  const updateCountdown = (): void => {
    if (step !== 'otp' || !codeWindow) return;
    const remaining = demoSecondsRemaining(codeWindow.resendAt);
    const expired = Date.now() >= codeWindow.expiresAt;
    resend.disabled = busy || remaining > 0;
    verify.disabled = busy || expired;
    countdown.textContent = remaining > 0
      ? `ارسال دوباره تا ${formatPersianNumber(remaining)} ثانیه`
      : 'امکان ارسال دوباره فراهم است.';
    if (expired && !expirationShown) {
      setFormFieldError(code, expiredMessage);
      status.textContent = expiredMessage;
      expirationShown = true;
    } else if (wasCoolingDown && remaining === 0 && !expired) {
      status.textContent = 'اکنون می‌توانید دوباره کد آزمایشی بگیرید.';
    }
    wasCoolingDown = remaining > 0;
    if (expired && remaining === 0) stopCountdown();
  };

  const prepareCode = (): void => {
    stopCountdown();
    codeWindow = createDemoOtpWindow(lifetime, cooldown);
    expirationShown = false;
    wasCoolingDown = true;
    code.value = '';
    setFormFieldError(code, '');
    phoneLabel.textContent = `${phone.value.slice(0, 4)}•••${phone.value.slice(-4)}`;
    setStep('otp');
    updateCountdown();
    ticker = window.setInterval(updateCountdown, 1000);
    status.textContent = 'کد آزمایشی آماده است؛ پیامکی ارسال نشده است.';
  };

  const withLoading = (form: HTMLFormElement, label: string, complete: () => void): void => {
    if (busy) return;
    const fieldset = form.querySelector<HTMLFieldSetElement>('[data-auth-controls]');
    const button = form.querySelector<HTMLButtonElement>('[data-auth-submit]');
    if (!fieldset || !button) return;
    busy = true;
    fieldset.disabled = true;
    button.disabled = true;
    button.textContent = label;
    form.setAttribute('aria-busy', 'true');
    status.textContent = label;
    loadingTimer = window.setTimeout(() => {
      loadingTimer = undefined;
      busy = false;
      fieldset.disabled = false;
      button.disabled = false;
      button.textContent = idleLabels.get(form) ?? '';
      form.removeAttribute('aria-busy');
      complete();
      updateCountdown();
    }, loadingDelay);
  };

  const resetPreview = (focus: boolean): void => {
    if (loadingTimer !== undefined) window.clearTimeout(loadingTimer);
    loadingTimer = undefined;
    busy = false;
    for (const form of forms) {
      form.reset();
      form.removeAttribute('aria-busy');
      form.querySelectorAll<HTMLInputElement>('[data-validate-field]').forEach((field) => setFormFieldError(field, ''));
      const button = form.querySelector<HTMLButtonElement>('[data-auth-submit]');
      if (button) button.textContent = idleLabels.get(form) ?? '';
    }
    phoneLabel.textContent = '';
    countdown.textContent = '';
    status.textContent = '';
    setStep('phone', focus);
  };

  const finishPreview = (): void => {
    resetPreview(false);
    setStep('complete');
    status.textContent = 'مسیر آزمایشی تکمیل شد؛ نشست ورود واقعی ایجاد نشده است.';
    window.location.assign(accountPreviewUrl);
  };

  const normalizeField = (field: HTMLInputElement): void => {
    if (field !== phone && field !== code) return;
    const normalized = normalizeDigits(field.value);
    if (normalized === field.value) return;
    const start = field.selectionStart;
    const end = field.selectionEnd;
    field.value = normalized;
    if (start !== null && end !== null) field.setSelectionRange(start, end);
  };

  const validate = (form: HTMLFormElement): boolean => {
    form.querySelectorAll<HTMLInputElement>('[data-validate-field]').forEach((field) => {
      normalizeField(field);
      validateFormField(field, true);
    });
    return form.reportValidity();
  };

  // Interception is attached before enabling a field. No form values are serialized.
  for (const form of forms) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (busy || form.dataset.authForm !== step || !validate(form)) return;
      if (step === 'phone') withLoading(form, 'در حال آماده‌سازی کد نمونه…', prepareCode);
      else if (step === 'profile') withLoading(form, 'در حال تکمیل پیش‌نمایش…', finishPreview);
      else if (step === 'otp' && codeWindow) {
        withLoading(form, 'در حال بررسی کد نمونه…', () => {
          if (!codeWindow) return;
          const result = checkDemoOtp(code.value, demoCode, codeWindow);
          if (result !== 'accepted') {
            const message = result === 'expired' ? expiredMessage : 'کد واردشده درست نیست؛ کد آزمایشی نمایش‌داده‌شده را وارد کنید.';
            setFormFieldError(code, message);
            status.textContent = message;
            code.focus({ preventScroll: true });
            return;
          }
          phone.value = '';
          code.value = '';
          phoneLabel.textContent = '';
          if (requireProfile) {
            setStep('profile');
            status.textContent = 'کد نمونه پذیرفته شد؛ مرحلهٔ تکمیل نام را نمایش می‌دهیم.';
          } else finishPreview();
        });
      }
    });
    form.addEventListener('invalid', (event) => {
      if (!(event.target instanceof HTMLInputElement)) return;
      // Keep demo verification errors until the code is edited or resent.
      if (event.target === code && code.validity.customError) {
        setFormFieldError(code, code.validationMessage);
        return;
      }
      validateFormField(event.target, true);
    }, true);
    form.addEventListener('input', (event) => {
      if (!(event.target instanceof HTMLInputElement)) return;
      const field = event.target;
      normalizeField(field);
      if (field === code && codeWindow && Date.now() >= codeWindow.expiresAt) setFormFieldError(code, expiredMessage);
      else {
        status.textContent = '';
        validateFormField(field, field.hasAttribute('aria-invalid'));
      }
    });
  }

  resend.addEventListener('click', () => {
    if (busy || !codeWindow || demoSecondsRemaining(codeWindow.resendAt) > 0) return;
    withLoading(otpForm, 'در حال آماده‌سازی کد نمونه…', prepareCode);
  });
  root.querySelector<HTMLButtonElement>('[data-auth-edit]')?.addEventListener('click', () => {
    if (busy) return;
    code.value = '';
    setFormFieldError(code, '');
    phoneLabel.textContent = '';
    status.textContent = '';
    setStep('phone');
  });
  root.querySelector<HTMLButtonElement>('[data-auth-restart]')?.addEventListener('click', () => resetPreview(true));
  // Clear personal input values and timers before navigation, including BFCache.
  window.addEventListener('pagehide', () => resetPreview(false));
  setStep('phone', false);
  root.setAttribute('data-auth-ready', '');
}
