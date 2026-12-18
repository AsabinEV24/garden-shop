import { useMemo } from 'react';
import { getActualPrice, hasDiscount } from '../utils';

export const INITIAL_FILTERS = {
  priceFrom: '',
  priceTo: '',
  onlyDiscount: false,
  sort: 'default',
};

const SORTERS = {
  newest: (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  'price-desc': (a, b) => getActualPrice(b) - getActualPrice(a),
  'price-asc': (a, b) => getActualPrice(a) - getActualPrice(b),
};

export function useFilteredProducts(products, filters) {
  return useMemo(() => {
    const from = filters.priceFrom === '' ? 0 : Number(filters.priceFrom);
    const to = filters.priceTo === '' ? Infinity : Number(filters.priceTo);

    const result = products.filter((product) => {
      const price = getActualPrice(product);
      if (price < from || price > to) return false;
      if (filters.onlyDiscount && !hasDiscount(product)) return false;
      return true;
    });

    const sorter = SORTERS[filters.sort];
    return sorter ? [...result].sort(sorter) : result;
  }, [products, filters]);
}
