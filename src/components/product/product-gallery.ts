import { renderCarouselControl } from '../common/carousel-control.ts';
import { escapeHtml } from '../common/html.ts';
import { formatPersianNumber } from '../common/format.ts';
import type { ImageAsset } from '../../types/image.ts';
import type { Product } from '../../types/product.ts';

interface ProductGalleryOptions {
  readonly id: string;
  readonly label: string;
  readonly images: readonly ImageAsset[];
}

// Static preview only. Remove this helper and its call when alternate photos arrive.
function withPreviewImages(images: readonly ImageAsset[]): readonly ImageAsset[] {
  return images.length === 1 ? Array.from({ length: 6 }, () => images[0]) : images;
}

export function getProductGalleryImages(product: Product): readonly ImageAsset[] {
  const images = [product.image, ...(product.gallery ?? [])];
  if (product.type === 'variable') {
    for (const { image } of product.variations) {
      if (image && !images.some((candidate) => candidate.src === image.src)) images.push(image);
    }
  }
  return withPreviewImages(images);
}

function renderThumbnail(image: ImageAsset, index: number, count: number, imageId: string): string {
  const extra = index === 3 && count > 4 ? formatPersianNumber(count - 4) : '';
  return `<button type="button" disabled class="product-gallery__thumb relative shrink-0 overflow-hidden rounded-xl bg-white"
    aria-controls="${escapeHtml(imageId)}" aria-pressed="${index === 0}" data-gallery-thumbnail="${index}" data-image-alt="${escapeHtml(image.alt)}">
    <span class="sr-only">نمایش تصویر ${formatPersianNumber(index + 1)} از ${formatPersianNumber(count)}، ${escapeHtml(image.alt)}</span>
    <img src="%BASE_URL%${escapeHtml(image.src)}" width="${image.width}" height="${image.height}" alt="" loading="lazy" decoding="async" class="absolute inset-0 m-auto h-9/10 w-9/10 object-contain" />
    ${extra ? `<span class="product-gallery__more">
      <span dir="ltr" aria-hidden="true">+${extra}</span>
      <span class="sr-only">و نمایش ${extra} تصویر دیگر</span>
    </span>` : ''}
  </button>`;
}

export function renderProductGallery({ id, label, images }: ProductGalleryOptions): string {
  const primary = images[0];
  if (!primary) return '';
  const imageId = `${id}-image`;
  const multiple = images.length > 1;

  return `<div class="product-gallery grid min-w-0 gap-3" role="group" aria-label="${escapeHtml(`تصاویر ${label}`)}" data-product-gallery data-gallery-index="0">
    <div class="product-gallery__stage relative min-w-0 overflow-hidden rounded-card bg-white">
      <div class="product-gallery__photo absolute inset-[3%]">
        <img id="${escapeHtml(imageId)}" src="%BASE_URL%${escapeHtml(primary.src)}" width="${primary.width}" height="${primary.height}" alt="${escapeHtml(primary.alt)}" decoding="async" fetchpriority="high" draggable="false" class="h-full w-full object-contain" data-gallery-image />
      </div>
      ${multiple ? `${renderCarouselControl({ direction: 'previous', controlsId: imageId, label: 'تصویر قبلی', disabled: true })}
      ${renderCarouselControl({ direction: 'next', controlsId: imageId, label: 'تصویر بعدی', disabled: true })}
      <span class="sr-only" role="status" aria-atomic="true" data-gallery-status></span>` : ''}
    </div>
    ${multiple ? `<div class="product-gallery__rail" role="group" aria-label="تصاویر کوچک محصول" data-gallery-rail${images.length > 4 ? ' data-collapsed' : ''}>
      ${images.map((image, index) => renderThumbnail(image, index, images.length, imageId)).join('\n')}
    </div>` : ''}
  </div>`;
}
