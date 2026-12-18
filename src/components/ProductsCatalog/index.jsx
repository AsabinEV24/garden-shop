import { useState } from 'react';
import ProductsFilter from '../ProductsFilter';
import ProductsList from '../ProductsList';
import { INITIAL_FILTERS, useFilteredProducts } from '../../hooks/useFilteredProducts';
import styles from './ProductsCatalog.module.css';

// Фильтр + список товаров. Переиспользуется на страницах категории, всех товаров и скидок
function ProductsCatalog({ products, showDiscountFilter = true }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const filteredProducts = useFilteredProducts(products, filters);

  return (
    <div className={styles.catalog}>
      <ProductsFilter
        filters={filters}
        onChange={setFilters}
        showDiscountFilter={showDiscountFilter}
      />
      <ProductsList products={filteredProducts} />
    </div>
  );
}

export default ProductsCatalog;
