import { accountNavigation } from './account.ts';
import { categories } from './categories.ts';
import type { FooterNavigation, MobileNavigationItem, NavigationItem } from '../types/navigation.ts';

const home = { label: 'صفحه اصلی', href: '%BASE_URL%' };
const products = { label: 'محصولات', href: '%BASE_URL%products/' };
export const cart = { label: 'سبد خرید', href: '%BASE_URL%cart/' };
export const login = { label: 'ورود و ثبت‌نام', href: '%BASE_URL%login/' };

// Secondary destinations are placeholders until their pages are requested.
export const mainNavigation: readonly NavigationItem[] = [
  home,
  products,
  { label: 'بلاگ', href: '#' },
  { label: 'تماس با ما', href: '#' },
];

export function getMobileNavigation(currentHref: string): readonly MobileNavigationItem[] {
  const dashboard = accountNavigation.find(({ id }) => id === 'dashboard')?.href;
  const accountHref = dashboard && currentHref.startsWith(dashboard) ? dashboard : login.href;
  const inCheckout = currentHref === '%BASE_URL%checkout/' || currentHref.startsWith('%BASE_URL%order-result/');

  const items: MobileNavigationItem[] = [
    { ...home, label: 'خانه', icon: 'home' },
    { ...products, icon: 'products' },
    { label: 'دسته‌ها', href: `${home.href}#categories-heading`, icon: 'categories' },
    { ...cart, icon: 'cart' },
    { label: 'حساب من', href: accountHref, icon: 'profile' },
  ];

  return items.map((item): MobileNavigationItem => {
    if (item.href === currentHref) return { ...item, current: 'page' };
    if ((item.href !== home.href && currentHref.startsWith(item.href)) || (item.icon === 'cart' && inCheckout)) {
      return { ...item, current: 'location' };
    }
    return item;
  });
}

const instagramHandle = 'ssecrethome';
const footerCategoryIds = ['stainless-steel', 'cooking-utensils', 'serveware', 'basin-colander'];

export const footerNavigation: FooterNavigation = {
  instagram: { label: `@${instagramHandle}`, href: `https://www.instagram.com/${instagramHandle}/` },
  groups: [
    {
      id: 'quick-links',
      title: 'دسترسی سریع',
      items: [
        ...mainNavigation.filter(({ href }) => href !== '#'),
        cart,
        login,
      ],
    },
    {
      id: 'account',
      title: 'حساب کاربری',
      items: accountNavigation.flatMap(({ label, href }) => href ? [{ label, href }] : []),
    },
    {
      id: 'categories',
      title: 'دسته‌بندی محصولات',
      items: categories.flatMap(({ id, label, href }) =>
        href && footerCategoryIds.includes(id) ? [{ label, href }] : []),
    },
  ],
};
