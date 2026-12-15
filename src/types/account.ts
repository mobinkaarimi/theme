import type { AddressValues } from './address.ts';

export interface MockCustomer {
  readonly id: number;
  readonly firstName: string;
  readonly lastName: string;
  readonly phone: string;
  readonly email: string;
}

export interface AccountAddress extends AddressValues {
  readonly id: number;
  readonly isDefault: boolean;
  readonly editUrl: string;
}

export type AccountSection = 'dashboard' | 'orders' | 'addresses' | 'profile';

export interface AccountNavigationItem {
  readonly id: AccountSection | 'logout';
  readonly label: string;
  readonly href?: string;
  readonly placeholder?: string;
}

