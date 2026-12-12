import type { ImageAsset } from './image.ts';

export interface Article {
  readonly id: number;
  readonly url: string;
  readonly title: string;
  readonly excerpt: string;
  readonly image: ImageAsset;
}
