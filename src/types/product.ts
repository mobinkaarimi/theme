import type { Category } from './category.ts';
import type { ImageAsset } from './image.ts';

export interface Product {
  readonly id: number;
  readonly url: string;
  readonly title: string;
  readonly image: ImageAsset;
  readonly categories: readonly Pick<Category, 'id' | 'label' | 'href'>[];
  readonly description: string;
  /** Mock prices are in toman; currency conversion belongs at the data boundary. */
  readonly price: number;
}
