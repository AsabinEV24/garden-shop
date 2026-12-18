import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, selectCategories } from '../../store/slices/categoriesSlice';
import { fetchProducts, selectProducts } from '../../store/slices/productsSlice';
import { hasDiscount } from '../../utils';
import Hero from '../../components/Hero';
import SectionHeader from '../../components/SectionHeader';
import CategoriesList from '../../components/CategoriesList';
import ProductsList from '../../components/ProductsList';
import DiscountForm from '../../components/DiscountForm';
import StatusMessage from '../../components/StatusMessage';
import styles from './HomePage.module.css';

const PREVIEW_COUNT = 4;

function HomePage() {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const products = useSelector(selectProducts);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  // по макету на главной — 4 случайных товара со скидкой
  const saleProducts = useMemo(
    () =>
      products.list
        .filter(hasDiscount)
        .sort(() => Math.random() - 0.5)
        .slice(0, PREVIEW_COUNT),
    [products.list]
  );

  return (
    <>
      <Hero />

      <section className={styles.section}>
        <div className="container">
          <SectionHeader title="Categories" linkTo="/categories" linkText="All categories" />
          <StatusMessage status={categories.status} error={categories.error} />
          {categories.status === 'succeeded' && (
            <CategoriesList categories={categories.list.slice(0, PREVIEW_COUNT)} />
          )}
        </div>
      </section>

      <DiscountForm />

      <section className={styles.sale}>
        <div className="container">
          <SectionHeader title="Sale" linkTo="/sales" linkText="All sales" />
          <StatusMessage status={products.status} error={products.error} />
          {products.status === 'succeeded' && <ProductsList products={saleProducts} />}
        </div>
      </section>
    </>
  );
}

export default HomePage;
