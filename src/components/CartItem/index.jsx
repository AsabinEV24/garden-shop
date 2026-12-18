import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { changeQuantity, removeFromCart } from '../../store/slices/cartSlice';
import { getImageUrl } from '../../utils';
import Counter from '../Counter';
import PriceTag from '../PriceTag';
import closeIcon from '../../assets/icons/close.svg';
import styles from './CartItem.module.css';

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <article className={styles.item}>
      <Link to={`/products/${item.id}`} className={styles.imageWrapper}>
        <img src={getImageUrl(item.image)} alt={item.title} className={styles.image} />
      </Link>

      <div className={styles.body}>
        <div className={styles.top}>
          <Link to={`/products/${item.id}`} className={styles.title}>
            {item.title}
          </Link>
          <button
            type="button"
            className={styles.remove}
            onClick={() => dispatch(removeFromCart(item.id))}
            aria-label="Remove from cart"
          >
            <img src={closeIcon} alt="" width="24" height="24" />
          </button>
        </div>

        <div className={styles.bottom}>
          <Counter
            value={item.quantity}
            onDecrement={() => dispatch(changeQuantity({ id: item.id, delta: -1 }))}
            onIncrement={() => dispatch(changeQuantity({ id: item.id, delta: 1 }))}
          />
          <PriceTag product={item} size="sm" quantity={item.quantity} />
        </div>
      </div>
    </article>
  );
}

export default CartItem;
