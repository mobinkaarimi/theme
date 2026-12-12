import type { NavigationItem } from '../types/navigation.ts';

// Secondary destinations are placeholders until their pages are requested.
export const mainNavigation: readonly NavigationItem[] = [
  { label: 'صفحه اصلی', href: './', current: true },
  { label: 'محصولات', href: '#' },
  { label: 'بلاگ', href: '#' },
  { label: 'تماس با ما', href: '#' },
];
