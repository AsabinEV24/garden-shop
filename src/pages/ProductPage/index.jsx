import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct, selectCurrentProduct } from '../../store/slices/productsSlice';
import { fetchCategories, selectCategories } from '../../store/slices/categoriesSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { getImageUrl } from '../../utils';
import Breadcrumbs from '../../components/Breadcrumbs';
import Button from '../../components/Button';
import Counter from '../../components/Counter';
import PriceTag from '../../components/PriceTag';
import DiscountBadge from '../../components/DiscountBadge';
import StatusMessage from '../../components/StatusMessage';
import NotFoundPage from '../NotFoundPage';
import styles from './ProductPage.module.css';

const SHORT_DESCRIPTION_LENGTH = 400;

function ProductPage() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const { product, status, error } = useSelector(selectCurrentProduct);
  const { list: categories } = useSelector(selectCategories);

  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    dispatch(fetchProduct(productId));
    dispatch(fetchCategories());
    setQuantity(1);
    setIsAdded(false);
    setIsExpanded(false);
  }, [dispatch, productId]);

  if (status === 'failed' && error === 'product not found') {
    return <NotFoundPage />;
  }

  // пока грузится (или в store ещё лежит предыдущий товар) — показываем лоадер
  if (status !== 'succeeded' || !product || String(product.id) !== productId) {
    return (
      <div className="page">
        <div className="container">
          <StatusMessage status={status} error={error} />
        </div>
      </div>
    );
  }

  const category = categories.find((el) => el.id === product.categoryId);
  const description = product.description ?? '';
  const isLongDescription = description.length > SHORT_DESCRIPTION_LENGTH;
  const visibleDescription =
    isLongDescription && !isExpanded
      ? `${description.slice(0, SHORT_DESCRIPTION_LENGTH)}...`
      : description;

  const breadcrumbs = [
    { label: 'Main page', to: '/' },
    { label: 'Categories', to: '/categories' },
    ...(category ? [{ label: category.title, to: `/categories/${category.id}` }] : []),
    { label: product.title },
  ];

  const handleAdd = () => {
    dispatch(addToCart({ product, quantity }));
    setIsAdded(true);
    setQuantity(1);
  };

  return (
    <div className="page">
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />

        <div className={styles.product}>
          <div className={styles.imageWrapper}>
            <img src={getImageUrl(product.image)} alt={product.title} className={styles.image} />
          </div>

          <div className={styles.info}>
            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.priceRow}>
              <PriceTag product={product} size="lg" />
              <DiscountBadge product={product} />
            </div>

            <div className={styles.actions}>
              <Counter
                value={quantity}
                onDecrement={() => setQuantity((prev) => Math.max(1, prev - 1))}
                onIncrement={() => setQuantity((prev) => prev + 1)}
              />
              <Button
                variant={isAdded ? 'done' : 'primary'}
                className={styles.addButton}
                onClick={handleAdd}
              >
                {isAdded ? 'Added' : 'Add to cart'}
              </Button>
            </div>

            <div className={styles.description}>
              <h2 className={styles.descriptionTitle}>Description</h2>
              <p className={styles.descriptionText}>{visibleDescription}</p>
              {isLongDescription && (
                <button
                  type="button"
                  className={styles.readMore}
                  onClick={() => setIsExpanded((prev) => !prev)}
                >
                  {isExpanded ? 'Hide' : 'Read more'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
