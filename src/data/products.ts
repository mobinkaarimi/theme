import { categories } from './categories.ts';
import type { Product } from '../types/product.ts';

function productCategories(...ids: string[]): Product['categories'] {
  return ids.flatMap((id) => {
    const category = categories.find((item) => item.id === id);
    if (!category) throw new Error(`Unknown product category: ${id}`);
    return [category];
  });
}

// One mock product per supplied image. Destinations remain placeholders.
export const products: readonly Product[] = [
  {
    id: 1,
    url: '#',
    title: 'صافی سه سایز شنگیا',
    image: {
      src: 'assets/images/product-1.png',
      alt: 'سه صافی استیل دسته‌دار شنگیا در اندازه‌های مختلف',
      width: 635,
      height: 953,
    },
    categories: productCategories('cooking-utensils'),
    description: 'سه صافی استیل دسته‌دار برای چای و مواد غذایی.',
    price: 460_000,
  },
  {
    id: 2,
    url: '#',
    title: 'نمکدان شیشه‌ای',
    image: {
      src: 'assets/images/product-2.png',
      alt: 'یک جفت نمکدان شیشه‌ای شفاف و شیاردار',
      width: 1396,
      height: 931,
    },
    categories: productCategories('serveware', 'salt-pepper'),
    description: 'نمکدان‌های شیشه‌ای شیاردار برای سفره و آشپزخانه.',
    price: 1_320_000,
  },
  {
    id: 3,
    url: '#',
    title: 'آبکش دسته سیلیکونی یونیک',
    image: {
      src: 'assets/images/product-3.png',
      alt: 'ست سه‌عددی آبکش مشکی یونیک با دسته‌های سیلیکونی',
      width: 1285,
      height: 857,
    },
    categories: productCategories('basin-colander'),
    description: 'ست سه‌عددی آبکش با پایه و دسته‌های سیلیکونی.',
    price: 11_460_000,
  },
  {
    id: 4,
    url: '#',
    title: 'سینی استیل مستطیلی دو عددی',
    image: {
      src: 'assets/images/product-4.png',
      alt: 'دو سینی استیل مستطیلی در دو اندازه',
      width: 1171,
      height: 1171,
    },
    categories: productCategories('stainless-steel', 'serveware'),
    description: 'دو سینی استیل مستطیلی برای سرو و پذیرایی.',
    price: 460_000,
  },
];
