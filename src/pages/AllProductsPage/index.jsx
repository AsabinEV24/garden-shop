import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, selectProducts } from '../../store/slices/productsSlice';
import Breadcrumbs from '../../components/Breadcrumbs';
import ProductsCatalog from '../../components/ProductsCatalog';
import StatusMessage from '../../components/StatusMessage';
import styles from './AllProductsPage.module.css';

function AllProductsPage() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector(selectProducts);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <Breadcrumbs items={[{ label: 'Main page', to: '/' }, { label: 'All products' }]} />
        <h1 className="page-title">All products</h1>
        <StatusMessage status={status} error={error} />
        {status === 'succeeded' && <ProductsCatalog products={list} />}
      </div>
    </div>
  );
}

export default AllProductsPage;
