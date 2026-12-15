export type ValidatedField = HTMLInputElement | HTMLTextAreaElement;

export function setFormFieldError(field: ValidatedField, message: string): void {
  field.setCustomValidity(message);
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  const error = document.getElementById(field.dataset.errorId ?? '');
  if (error) {
    error.textContent = message;
    error.hidden = !message;
  }
}

/** Native constraints with shared Persian messages and optional inline errors. */
export function validateFormField(field: ValidatedField, showError: boolean): void {
  field.setCustomValidity('');
  const textField = field instanceof HTMLTextAreaElement || !['checkbox', 'radio'].includes(field.type);
  let message = '';
  if (field.validity.valueMissing || (textField && field.required && !field.value.trim())) {
    message = field.dataset.requiredMessage ?? `${field.dataset.fieldLabel ?? 'این فیلد'} را وارد کنید.`;
  } else if (field.validity.typeMismatch) {
    message = 'یک نشانی ایمیل معتبر، مانند name@example.com وارد کنید.';
  } else if (!field.validity.valid) {
    message = field.dataset.validationMessage ?? `مقدار ${field.dataset.fieldLabel ?? 'این فیلد'} را بررسی کنید.`;
  }
  if (showError) setFormFieldError(field, message);
  else field.setCustomValidity(message);
}
