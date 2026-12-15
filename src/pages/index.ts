import { renderDocument } from '../components/layout/document.ts';
import { footerNavigation, getMobileNavigation, mainNavigation } from '../data/navigation.ts';
import { products } from '../data/products.ts';
import { renderHomePage } from './home.ts';
import { renderProductsPage } from './products.ts';
import { renderProductDetailPage } from './product-detail.ts';
import { renderCartPage } from './cart.ts';
import { renderCheckoutPage } from './checkout.ts';
import { renderOrderResultPage } from './order-result.ts';
import { renderLoginPage } from './login.ts';
import {
  renderAccountAddressEditorPage, renderAccountAddressesPage, renderAccountDashboardPage,
  renderAccountOrderPage, renderAccountOrdersPage, renderAccountProfilePage,
} from './account.ts';
import { accountAddresses, accountOrders } from '../data/account.ts';
import { orderResultStatuses } from '../data/order-result-statuses.ts';
import type { NavigationItem } from '../types/navigation.ts';
import type { OrderResultStatus } from '../types/order.ts';

interface StaticPage {
  readonly input: string;
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly entry?: string;
  readonly stylesheet?: string;
  readonly render: () => string;
}

export const staticPages: readonly StaticPage[] = [
  {
    input: 'index.html',
    path: '/',
    title: 'سکرت هوم | Secret Home',
    description: 'سکرت هوم؛ لوازم آشپزخانه و خانه',
    entry: '/src/main.ts',
    stylesheet: undefined,
    render: renderHomePage,
  },
  {
    input: 'products/index.html',
    path: '/products/',
    title: 'محصولات | سکرت هوم',
    description: 'محصولات آشپزخانه و خانه سکرت هوم؛ انتخاب بر اساس دسته‌بندی، قیمت، رنگ، برند و جنس',
    entry: '/src/products.ts',
    stylesheet: '/src/styles/shop.css',
    render: renderProductsPage,
  },
  {
    input: 'cart/index.html',
    path: '/cart/',
    title: 'سبد خرید | سکرت هوم',
    description: 'سبد خرید سکرت هوم',
    entry: '/src/cart.ts',
    stylesheet: '/src/styles/cart.css',
    render: renderCartPage,
  },
  {
    input: 'checkout/index.html',
    path: '/checkout/',
    title: 'تکمیل سفارش | سکرت هوم',
    description: 'پیش‌نمایش اطلاعات مشتری، نشانی و خلاصهٔ سفارش سکرت هوم',
    entry: '/src/checkout.ts',
    stylesheet: '/src/styles/forms.css',
    render: renderCheckoutPage,
  },
  {
    input: 'login/index.html',
    path: '/login/',
    title: 'ورود و ثبت‌نام | سکرت هوم',
    description: 'پیش‌نمایش ورود و ثبت‌نام با شماره موبایل در سکرت هوم',
    entry: '/src/login.ts',
    stylesheet: '/src/styles/auth.css',
    render: renderLoginPage,
  },
  {
    input: 'my-account/index.html',
    path: '/my-account/',
    title: 'پیشخوان حساب کاربری | سکرت هوم',
    description: 'پیش‌نمایش عمومی حساب مشتری و سفارش‌های ساختگی سکرت هوم',
    render: renderAccountDashboardPage,
  },
  {
    input: 'my-account/orders/index.html',
    path: '/my-account/orders/',
    title: 'سفارشات من | سکرت هوم',
    description: 'فهرست سفارش‌های نمونهٔ حساب کاربری سکرت هوم',
    render: renderAccountOrdersPage,
  },
  {
    input: 'my-account/addresses/index.html', path: '/my-account/addresses/',
    title: 'آدرس‌های من | سکرت هوم', description: 'فهرست نشانی‌های ساختگی حساب نمونهٔ سکرت هوم',
    entry: '/src/account.ts', stylesheet: '/src/styles/forms.css', render: renderAccountAddressesPage,
  },
  {
    input: 'my-account/addresses/new/index.html', path: '/my-account/addresses/new/',
    title: 'افزودن آدرس جدید | سکرت هوم', description: 'پیش‌نمایش فرم افزودن نشانی سکرت هوم بدون ذخیره‌سازی',
    entry: '/src/account.ts', stylesheet: '/src/styles/forms.css', render: () => renderAccountAddressEditorPage(),
  },
  ...accountAddresses.map((address) => {
    const path = address.editUrl.replace('%BASE_URL%', '/');
    return {
      input: `${path.slice(1)}index.html`, path,
      title: 'ویرایش نشانی | سکرت هوم', description: 'پیش‌نمایش فرم ویرایش نشانی ساختگی سکرت هوم',
      entry: '/src/account.ts', stylesheet: '/src/styles/forms.css', render: () => renderAccountAddressEditorPage(address),
    };
  }),
  {
    input: 'my-account/profile/index.html', path: '/my-account/profile/',
    title: 'اطلاعات حساب کاربری | سکرت هوم', description: 'پیش‌نمایش فرم اطلاعات حساب سکرت هوم بدون ذخیره‌سازی یا تأیید شماره',
    entry: '/src/account.ts', stylesheet: '/src/styles/forms.css', render: renderAccountProfilePage,
  },
  ...accountOrders.map((order) => {
    const path = order.url.replace('%BASE_URL%', '/');
    return {
      input: `${path.slice(1)}index.html`, path,
      title: `جزئیات سفارش ${order.number} | سکرت هوم`,
      description: `پیش‌نمایش عمومی جزئیات سفارش نمونهٔ ${order.number}`,
      render: () => renderAccountOrderPage(order),
    };
  }),
  ...(Object.keys(orderResultStatuses) as OrderResultStatus[]).map((status) => ({
    input: `order-result/${status}/index.html`,
    path: `/order-result/${status}/`,
    title: `${orderResultStatuses[status].heading} | سکرت هوم`,
    description: orderResultStatuses[status].message,
    render: () => renderOrderResultPage(status),
  })),
  ...products.map((product) => {
    const path = product.url.replace('%BASE_URL%', '/');
    return {
      input: `${path.slice(1)}index.html`,
      path,
      title: `${product.title} | سکرت هوم`,
      description: product.description,
      entry: '/src/product-detail.ts',
      stylesheet: '/src/styles/product-detail.css',
      render: () => renderProductDetailPage(product, products),
    };
  }),
];

export function renderStaticPage(path: string): string | undefined {
  const page = staticPages.find((item) => path === `/${item.input}` || path === item.path);
  if (!page) return undefined;

  const navigationHref = `%BASE_URL%${page.path.slice(1)}`;
  const markCurrent = (item: NavigationItem) => ({ ...item, current: item.href === navigationHref });
  return renderDocument({
    title: page.title,
    description: page.description,
    content: page.render(),
    navigation: mainNavigation.map(markCurrent),
    mobileNavigation: getMobileNavigation(navigationHref),
    footerNavigation: {
      ...footerNavigation,
      groups: footerNavigation.groups.map((group) => ({ ...group, items: group.items.map(markCurrent) })),
    },
    entry: page.entry,
    stylesheet: page.stylesheet,
  });
}
