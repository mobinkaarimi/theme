import { renderAccountLayout } from '../components/layout/account-layout.ts';
import { renderAccountDashboard } from '../components/account/account-dashboard.ts';
import { renderOrderList } from '../components/order/order-list.ts';
import { renderOrderDetail } from '../components/order/order-detail.ts';
import { renderAddressList } from '../components/account/address-list.ts';
import { renderAddressEditor } from '../components/account/address-editor.ts';
import { renderProfileForm } from '../components/account/profile-form.ts';
import { accountAddresses, accountNavigation, accountOrders, mockCustomer } from '../data/account.ts';
import type { AccountAddress } from '../types/account.ts';
import type { MockOrder } from '../types/order.ts';

export function renderAccountDashboardPage(): string {
  return renderAccountLayout({
    title: 'پیشخوان', activeSection: 'dashboard', navigation: accountNavigation,
    content: renderAccountDashboard(mockCustomer, accountOrders, accountNavigation),
  });
}

export function renderAccountOrdersPage(): string {
  return renderAccountLayout({
    title: 'سفارشات من', activeSection: 'orders', navigation: accountNavigation,
    content: renderOrderList(accountOrders),
  });
}

export function renderAccountOrderPage(order: MockOrder): string {
  return renderAccountLayout({
    title: 'جزئیات سفارش', activeSection: 'orders', sectionIsParent: true, navigation: accountNavigation,
    content: renderOrderDetail(order),
  });
}

export function renderAccountAddressesPage(): string {
  return renderAccountLayout({
    title: 'آدرس‌های من', activeSection: 'addresses', navigation: accountNavigation,
    content: renderAddressList(accountAddresses),
  });
}

export function renderAccountAddressEditorPage(address?: AccountAddress): string {
  return renderAccountLayout({
    title: address ? 'ویرایش نشانی' : 'افزودن آدرس جدید', activeSection: 'addresses', sectionIsParent: true, navigation: accountNavigation,
    content: renderAddressEditor(address),
  });
}

export function renderAccountProfilePage(): string {
  return renderAccountLayout({
    title: 'اطلاعات حساب کاربری', activeSection: 'profile', navigation: accountNavigation,
    content: renderProfileForm(mockCustomer),
  });
}
