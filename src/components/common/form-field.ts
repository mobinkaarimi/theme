import { escapeHtml } from './html.ts';

interface FormFieldOptions {
  readonly id: string;
  readonly label: string;
  readonly type?: 'text' | 'tel' | 'email' | 'textarea';
  readonly autocomplete?: string;
  readonly required?: boolean;
  readonly inputmode?: 'numeric';
  readonly pattern?: string;
  readonly message?: string;
  readonly hint?: string;
  readonly rows?: number;
  readonly maxLength?: number;
  readonly value?: string;
}

export function renderFormField({
  id, label, type = 'text', autocomplete = 'off', required = false, inputmode, pattern, message, hint, rows = 4, maxLength, value,
}: FormFieldOptions): string {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const attributes = `id="${escapeHtml(id)}" name="${escapeHtml(id)}" class="form-control" autocomplete="${escapeHtml(autocomplete)}"
    ${required ? 'required' : ''} ${type === 'tel' || type === 'email' || inputmode === 'numeric' ? 'dir="ltr"' : ''}
    ${inputmode ? `inputmode="${inputmode}"` : ''} ${pattern ? `pattern="${escapeHtml(pattern)}"` : ''}
    ${maxLength ? `maxlength="${maxLength}"` : ''}
    aria-describedby="${hint ? `${escapeHtml(hintId)} ` : ''}${escapeHtml(errorId)}" aria-errormessage="${escapeHtml(errorId)}"
    data-validate-field data-field-label="${escapeHtml(label)}" data-error-id="${escapeHtml(errorId)}"
    ${message ? `data-validation-message="${escapeHtml(message)}"` : ''}`;

  return `<div class="min-w-0${type === 'textarea' ? ' sm:col-span-2' : ''}">
    <label for="${escapeHtml(id)}" class="mb-2 block text-sm font-medium leading-6">
      ${escapeHtml(label)}${required ? '<span aria-hidden="true" class="ms-1 text-card-accent">*</span>' : '<span class="ms-1 text-xs text-card-muted">(اختیاری)</span>'}
    </label>
    ${type === 'textarea'
      ? `<textarea ${attributes} rows="${rows}">${escapeHtml(value ?? '')}</textarea>`
      : `<input ${attributes} type="${type}"${value !== undefined ? ` value="${escapeHtml(value)}"` : ''} />`}
    ${hint ? `<p id="${escapeHtml(hintId)}" class="mt-2 text-xs leading-5 text-card-muted">${escapeHtml(hint)}</p>` : ''}
    <p id="${escapeHtml(errorId)}" class="mt-2 text-sm leading-6 text-danger" hidden></p>
  </div>`;
}
