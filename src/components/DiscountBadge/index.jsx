import { getDiscountPercent, hasDiscount } from '../../utils';
import styles from './DiscountBadge.module.css';

function DiscountBadge({ product, className = '' }) {
  if (!hasDiscount(product)) return null;

  return <span className={`${styles.badge} ${className}`}>-{getDiscountPercent(product)}%</span>;
}

export default DiscountBadge;
