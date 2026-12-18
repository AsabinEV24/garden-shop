import { formatPrice, getActualPrice, hasDiscount } from '../../utils';
import styles from './PriceTag.module.css';

// size: md — карточка, lg — страница товара, sm — корзина
// quantity — умножает цену (для строки корзины)
function PriceTag({ product, size = 'md', quantity = 1 }) {
  const discounted = hasDiscount(product);

  return (
    <div className={`${styles.price} ${styles[size]}`}>
      <span className={styles.actual}>{formatPrice(getActualPrice(product) * quantity)}</span>
      {discounted && <span className={styles.old}>{formatPrice(product.price * quantity)}</span>}
    </div>
  );
}

export default PriceTag;
