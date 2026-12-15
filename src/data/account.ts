import { orders } from './orders.ts';
import type { AccountAddress, AccountNavigationItem, MockCustomer } from '../types/account.ts';
import type { MockOrder } from '../types/order.ts';

// Public fictional identity; never replaced with phone/name values from the auth UI.
export const mockCustomer: MockCustomer = {
  id: 1, firstName: 'کاربر', lastName: 'آزمایشی', phone: '09000000000', email: 'customer@example.invalid',
};

// Synthetic contacts/streets/postal codes, not verified or real customer addresses.
const addressRecords: readonly Omit<AccountAddress, 'editUrl'>[] = [
  {
    id: 1, firstName: mockCustomer.firstName, lastName: mockCustomer.lastName,
    phone: mockCustomer.phone, email: mockCustomer.email, province: 'تهران', city: 'تهران',
    address: 'خیابان فرضی، کوچهٔ نمونه', building: 'پلاک ۱۰، واحد ۲', postalCode: '0000000000', isDefault: true,
  },
  {
    id: 2, firstName: 'گیرنده', lastName: 'دوم آزمایشی', phone: '09000000001', email: '',
    province: 'البرز', city: 'کرج', address: 'خیابان فرضی دوم، کوچهٔ ساختگی',
    building: 'پلاک ۸، واحد ۱', postalCode: '0000000001', isDefault: false,
  },
];

export const accountAddresses: readonly AccountAddress[] = addressRecords.map((address) => ({
  ...address, editUrl: `%BASE_URL%my-account/addresses/${address.id}/edit/`,
}));

export const accountOrders: readonly MockOrder[] = orders.filter((order) => order.customerId === mockCustomer.id)
  .sort((first, second) => second.placedAt.localeCompare(first.placedAt) || second.id - first.id);

export const accountNavigation: readonly AccountNavigationItem[] = [
  { id: 'dashboard', label: 'پیشخوان', href: '%BASE_URL%my-account/' },
  { id: 'orders', label: 'سفارشات من', href: '%BASE_URL%my-account/orders/' },
  { id: 'addresses', label: 'آدرس‌های من', href: '%BASE_URL%my-account/addresses/' },
  { id: 'profile', label: 'اطلاعات حساب کاربری', href: '%BASE_URL%my-account/profile/' },
  { id: 'logout', label: 'خروج', placeholder: 'نمایشی؛ نشست واقعی وجود ندارد' },
];
