import { renderBreadcrumb } from '../components/common/breadcrumb.ts';
import { getProductGalleryImages, renderProductGallery } from '../components/product/product-gallery.ts';
import { renderProductSummary } from '../components/product/product-summary.ts';
import { renderProductDescription } from '../components/product/product-description.ts';
import { renderProductCarousel } from '../components/product/product-carousel.ts';
import type { Product } from '../types/product.ts';

function selectRelatedProducts(product: Product, catalog: readonly Product[]): readonly Product[] {
  const categoryIds = new Set(product.categories.map((category) => category.id));
  return catalog.filter((candidate) => candidate.id !== product.id
    && candidate.categories.some((category) => categoryIds.has(category.id)));
}

export function renderProductDetailPage(product: Product, catalog: readonly Product[]): string {
  const relatedProducts = selectRelatedProducts(product, catalog);
  const galleryImages = getProductGalleryImages(product);
  const primaryCategory = product.categories[0];
  return `<section class="product-detail container" aria-labelledby="product-${product.id}-title" data-product-detail data-product-id="${product.id}">
    ${renderBreadcrumb([
      { label: 'محصولات', href: '%BASE_URL%products/' },
      ...(primaryCategory ? [{ label: primaryCategory.label, href: primaryCategory.href }] : []),
      { label: product.title },
    ])}
    <div class="product-detail__hero grid min-w-0 items-start">
      ${renderProductGallery({
        id: `product-${product.id}-gallery`,
        label: product.title,
        images: galleryImages,
      })}
      ${renderProductSummary(product, galleryImages)}
    </div>
  </section>
  ${renderProductDescription(product)}
  ${renderProductCarousel({
    id: 'related-products',
    heading: 'محصولات مشابه',
    products: relatedProducts,
  })}`;
}
