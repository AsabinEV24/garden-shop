import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectIsInCart } from '../../store/slices/cartSlice';
import { getImageUrl } from '../../utils';
import Button from '../Button';
import PriceTag from '../PriceTag';
import DiscountBadge from '../DiscountBadge';
import styles from './ProductCard.module.css';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const isInCart = useSelector(selectIsInCart(product.id));

  const handleAdd = () => dispatch(addToCart({ product }));

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Link to={`/products/${product.id}`} tabIndex={-1}>
          <img
            src={getImageUrl(product.image)}
            alt={product.title}
            className={styles.image}
            loading="lazy"
          />
        </Link>
        <DiscountBadge product={product} className={styles.badge} />
        <Button
          variant={isInCart ? 'done' : 'primary'}
          className={`${styles.addButton} ${isInCart ? styles.addButtonVisible : ''}`}
          onClick={handleAdd}
          disabled={isInCart}
        >
          {isInCart ? 'Added' : 'Add to cart'}
        </Button>
      </div>

      <Link to={`/products/${product.id}`} className={styles.info}>
        <h3 className={styles.title}>{product.title}</h3>
        <PriceTag product={product} />
      </Link>
    </article>
  );
}

export default ProductCard;
