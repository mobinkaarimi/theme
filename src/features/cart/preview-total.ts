/** Static-preview arithmetic only; WooCommerce will own production cart totals. */
export function calculatePreviewTotal(
  items: readonly { readonly unitPrice: number; readonly quantity: number }[],
): number {
  return items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}
