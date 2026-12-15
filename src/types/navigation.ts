export interface NavigationItem {
  readonly label: string;
  readonly href: string;
  readonly current?: boolean;
}

export interface MobileNavigationItem extends Pick<NavigationItem, 'label' | 'href'> {
  readonly icon: 'home' | 'products' | 'categories' | 'cart' | 'profile';
  readonly current?: 'page' | 'location';
}

export interface FooterNavigation {
  readonly instagram: NavigationItem;
  readonly groups: readonly {
    readonly id: string;
    readonly title: string;
    readonly items: readonly NavigationItem[];
  }[];
}
