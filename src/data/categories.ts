import type { Category } from '../types/category.ts';

const categoryRecords: readonly Category[] = [
  { id: 'stainless-steel', label: 'ظروف استیل', icon: 'assets/svg/stainless-steel.svg' },
  { id: 'salt-pepper', label: 'فلفل ساب و نمکدان', icon: 'assets/svg/salt-pepper.svg' },
  { id: 'food-storage', label: 'ظروف فریزری و نگهدارنده', icon: 'assets/svg/food-storage.svg' },
  { id: 'bottle-pitcher', label: 'بطری و پارچ', icon: 'assets/svg/bottle-pitcher.svg' },
  { id: 'teapot-kettle', label: 'قوری و کتری', icon: 'assets/svg/teapot-kettle.svg' },
  { id: 'soap-laundry', label: 'جامایع و لاندری', icon: 'assets/svg/soap-laundry.svg' },
  { id: 'home-decor', label: 'دکوری و تزئینات', icon: 'assets/svg/home-decor.svg' },
  { id: 'cooking-utensils', label: 'ابزار آشپزی', icon: 'assets/svg/cooking-utensils.svg' },
  { id: 'cookware', label: 'ماهیتابه و قابلمه', icon: 'assets/svg/cookware.svg' },
  { id: 'mug-glass', label: 'ماگ و لیوان', icon: 'assets/svg/mug-glass.svg' },
  { id: 'serveware', label: 'لوازم پذیرایی', icon: 'assets/svg/serveware.svg' },
  { id: 'kitchen-accessories', label: 'لوازم آشپزخانه', icon: 'assets/svg/kitchen-accessories.svg' },
  { id: 'basin-colander', label: 'لگن و آبکش', icon: 'assets/svg/basin-colander.svg' },
  { id: 'other-products', label: 'سایر محصولات', icon: 'assets/svg/other-products.svg' },
];

// IDs are stable category slugs; every presentation uses the same destination.
export const categories: readonly Category[] = categoryRecords.map((category) => ({
  ...category,
  href: `%BASE_URL%products/?category=${category.id}`,
}));
