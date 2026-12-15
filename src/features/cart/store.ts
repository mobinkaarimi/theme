import type { CartQuantities } from '../../types/cart.ts';

const key = `secret-home:cart:${import.meta.env.BASE_URL}`;
const limits: CartQuantities = JSON.parse(document.body.dataset.cartLimits ?? '{}');
const listeners = new Set<(items: CartQuantities) => void>();
let quantities: CartQuantities = {};

export function getCartLimit(id: string): number {
  return Object.hasOwn(limits, id) ? limits[id] : 0;
}

function read(): CartQuantities {
  const stored = JSON.parse(localStorage.getItem(key) ?? '{}');
  const items: Record<string, number> = {};
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
    for (const [id, value] of Object.entries(stored)) {
      const limit = getCartLimit(id);
      if (limit && typeof value === 'number' && Number.isSafeInteger(value) && value > 0) {
        items[id] = Math.min(value, limit);
      }
    }
  }
  return items;
}

function publish(items: CartQuantities): void {
  quantities = items;
  listeners.forEach((listener) => listener(items));
}

function restore(): void {
  let items: CartQuantities;
  try { items = read(); }
  catch { return; }
  publish(items);
}

export function watchCart(listener: (items: CartQuantities) => void): void {
  listeners.add(listener);
  listener(quantities);
}

export function cartQuantity(id: string): number {
  return quantities[id] ?? 0;
}

// Commit synchronously before updating any view. A stale add cannot double a line.
export function changeCart(id: string, action: 'add' | 'increase' | 'decrease'): boolean {
  const limit = getCartLimit(id);
  if (!limit) return false;
  let next: CartQuantities;
  try {
    const items = { ...read() };
    const current = items[id] ?? 0;
    if (action === 'add') items[id] = current || 1;
    else if (current && action === 'increase') items[id] = Math.min(current + 1, limit);
    else if (current > 1) items[id] = current - 1;
    else delete items[id];
    localStorage.setItem(key, JSON.stringify(items));
    next = items;
  } catch {
    restore();
    return false;
  }
  publish(next);
  return true;
}

restore();
window.addEventListener('storage', (event) => {
  if (event.key === key || event.key === null) restore();
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted) restore();
});
