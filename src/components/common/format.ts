const persianNumberFormatter = new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 });

export function formatPersianNumber(value: number): string {
  return persianNumberFormatter.format(value);
}

export function formatToman(value: number): string {
  return `${formatPersianNumber(value)} تومان`;
}

export function normalizeDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) - (digit >= '۰' ? 0x06f0 : 0x0660)));
}
