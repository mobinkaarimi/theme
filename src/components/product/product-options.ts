import { escapeHtml } from '../common/html.ts';
import type { VariableProduct } from '../../types/product.ts';
import type { ImageAsset } from '../../types/image.ts';
import type { VariationPreviewConfig } from '../../features/product-detail/variations.ts';

export function renderProductOptions(product: VariableProduct, galleryImages: readonly ImageAsset[]): string {
  const prefix = `product-${product.id}-options`;
  const config: VariationPreviewConfig = {
    attributes: product.attributes.map(({ id, label, values }) => ({
      id, label, values: values.map(({ id, label }) => ({ id, label })),
    })),
    variations: product.variations.map(({ image, ...offer }) => ({
      ...offer,
      imageIndex: image ? galleryImages.findIndex((candidate) => candidate.src === image.src) : undefined,
    })),
  };

  return `<div class="product-options relative grid gap-4" data-variation-preview data-variation-config="${escapeHtml(JSON.stringify(config))}">
    ${product.attributes.map((attribute) => `<fieldset disabled class="min-w-0" aria-describedby="${prefix}-status" data-variation-controls="${attribute.id}">
      <legend class="mb-2 text-base font-medium leading-7">${escapeHtml(attribute.label)}</legend>
      <div class="flex flex-wrap gap-2.5">
        ${attribute.values.map((option) => `<label class="product-option relative flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-card-border/25 bg-white px-4 py-2 text-sm font-medium leading-6">
          <input type="radio" name="${prefix}-${attribute.id}" value="${escapeHtml(option.id)}" required class="sr-only" data-variation-attribute="${attribute.id}" />
          ${option.swatch ? `<span class="size-5 shrink-0 rounded-full border border-card-border/40" style="background-color: ${escapeHtml(option.swatch)}" aria-hidden="true"></span>` : ''}
          <span class="product-option__label">${escapeHtml(option.label)}</span>
          <span class="sr-only" hidden data-unavailable-label>ناموجود با انتخاب فعلی</span>
        </label>`).join('\n')}
      </div>
    </fieldset>`).join('\n')}
    <button type="button" disabled class="absolute -top-2 end-0 min-h-11 text-sm leading-6 text-card-accent underline underline-offset-4 disabled:invisible" data-variation-reset>پاک کردن انتخاب‌ها</button>
  </div>`;
}
