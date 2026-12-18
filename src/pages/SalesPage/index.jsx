import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, selectProducts } from '../../store/slices/productsSlice';
import { hasDiscount } from '../../utils';
import Breadcrumbs from '../../components/Breadcrumbs';
import ProductsCatalog from '../../components/ProductsCatalog';
import StatusMessage from '../../components/StatusMessage';
import styles from './SalesPage.module.css';

function SalesPage() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector(selectProducts);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const saleProducts = useMemo(() => list.filter(hasDiscount), [list]);

  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <Breadcrumbs items={[{ label: 'Main page', to: '/' }, { label: 'All sales' }]} />
        <h1 className="page-title">Discounted items</h1>
        <StatusMessage status={status} error={error} />
        {status === 'succeeded' && (
          // все товары здесь со скидкой — чекбокс "Discounted items" не нужен
          <ProductsCatalog products={saleProducts} showDiscountFilter={false} />
        )}
      </div>
    </div>
  );
}

export default SalesPage;
