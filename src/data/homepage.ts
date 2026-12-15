import { products } from './products.ts';
import { articles } from './articles.ts';

function selectRecords<T extends { readonly id: number }>(records: readonly T[], ids: readonly number[]): readonly T[] {
  return ids.map((id) => {
    const record = records.find((item) => item.id === id);
    if (!record) throw new Error(`Unknown homepage record: ${id}`);
    return record;
  });
}

// Collections reference canonical records; IDs also determine their display order.
export const popularProducts = selectRecords(products, [1, 2, 3, 4, 5, 6, 7, 8]);
export const latestArticles = selectRecords(articles, [1, 2, 3, 4, 5, 6]);
