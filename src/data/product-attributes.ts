import type { ProductAttributeDefinition, ProductAttributeDefinitions, VariationAttributeId } from '../types/product-attribute.ts';

export const productAttributes: ProductAttributeDefinitions = {
  color: {
    label: 'رنگ',
    values: [
      { id: 'silver', label: 'نقره‌ای', swatch: '#c4c6c8' },
      { id: 'black', label: 'مشکی', swatch: '#292929' },
      { id: 'clear', label: 'شفاف', swatch: 'transparent' },
      { id: 'gray', label: 'طوسی', swatch: '#929292' },
    ],
  },
  brand: {
    label: 'برند',
    values: [
      { id: 'shengya', label: 'شنگیا' },
      { id: 'unique', label: 'یونیک' },
      { id: 'pasabahce', label: 'پاشاباغچه' },
      { id: 'generic', label: 'متفرقه' },
    ],
  },
  material: {
    label: 'جنس',
    values: [
      { id: 'stainless-steel', label: 'استیل ضدزنگ' },
      { id: 'glass', label: 'شیشه' },
      { id: 'plastic', label: 'پلاستیک' },
    ],
  },
};

// Detail-page choices reuse the same color IDs/labels as listing filters.
export const variationAttributeDefinitions: Readonly<Record<VariationAttributeId, ProductAttributeDefinition>> = {
  color: productAttributes.color,
  size: {
    label: 'اندازه',
    values: [
      { id: 'small', label: 'کوچک' },
      { id: 'medium', label: 'متوسط' },
      { id: 'large', label: 'بزرگ' },
    ],
  },
};
