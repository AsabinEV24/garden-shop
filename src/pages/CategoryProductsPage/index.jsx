import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryProducts, selectCurrentCategory } from '../../store/slices/categoriesSlice';
import Breadcrumbs from '../../components/Breadcrumbs';
import ProductsCatalog from '../../components/ProductsCatalog';
import StatusMessage from '../../components/StatusMessage';
import styles from './CategoryProductsPage.module.css';

function CategoryProductsPage() {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const { category, products, status, error } = useSelector(selectCurrentCategory);

  useEffect(() => {
    dispatch(fetchCategoryProducts(categoryId));
  }, [dispatch, categoryId]);

  const title = category?.title ?? (status === 'failed' ? 'Category' : '');

  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Main page', to: '/' },
            { label: 'Categories', to: '/categories' },
            { label: title || '...' },
          ]}
        />
        <h1 className="page-title">{title}</h1>
        {/* бэкенд отвечает ошибкой "empty category", если в категории нет товаров */}
        {status === 'failed' && error === 'empty category' ? (
          <StatusMessage>There are no products in this category yet</StatusMessage>
        ) : (
          <StatusMessage status={status} error={error} />
        )}
        {status === 'succeeded' && <ProductsCatalog key={categoryId} products={products} />}
      </div>
    </div>
  );
}

export default CategoryProductsPage;
