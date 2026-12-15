import { formatPersianNumber } from '../common/format.ts';
import { getMinimumVariation, getPurchaseLimit } from '../../features/product-detail/variations.ts';
import type { Product, ProductOffer } from '../../types/product.ts';

export function renderOfferPrice(offer?: ProductOffer, startingAt = false): string {
  if (!offer || !getPurchaseLimit(offer)) return '<span class="text-card-muted">ناموجود</span>';

  const { price, regularPrice } = offer;
  const onSale = regularPrice !== undefined && Number.isSafeInteger(regularPrice) && regularPrice > price;
  return `<span class="product-price${onSale ? ' product-price--sale' : ''}" dir="rtl">
    ${startingAt ? '<span class="product-price__prefix">از</span>' : ''}
    ${onSale ? `<del><span class="sr-only">قیمت قبلی </span><bdi dir="ltr">${formatPersianNumber(regularPrice)}</bdi><span class="sr-only"> تومان</span></del><span class="sr-only">قیمت فعلی </span>` : ''}
    <bdi dir="ltr">${formatPersianNumber(price)}</bdi>
    <span class="product-price__currency">تومان</span>
  </span>`;
}

export function renderProductPrice(product: Product): string {
  return product.type === 'variable'
    ? renderOfferPrice(getMinimumVariation(product), true)
    : renderOfferPrice(product);
}
