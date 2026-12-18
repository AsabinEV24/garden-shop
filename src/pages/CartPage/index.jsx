import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, selectCartItems } from '../../store/slices/cartSlice';
import SectionHeader from '../../components/SectionHeader';
import CartItem from '../../components/CartItem';
import OrderForm from '../../components/OrderForm';
import OrderSuccessModal from '../../components/OrderSuccessModal';
import Button from '../../components/Button';
import styles from './CartPage.module.css';

function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  // корзина очищается после закрытия окна "Congratulations!" (как в макете)
  const handleCloseModal = useCallback(() => {
    setIsOrderPlaced(false);
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <SectionHeader as="h1" title="Shopping cart" linkTo="/" linkText="Back to the store" />

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyText}>
              Looks like you have no items in your basket currently.
            </p>
            <Button wide onClick={() => navigate('/products')}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className={styles.content}>
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.id}>
                  <CartItem item={item} />
                </li>
              ))}
            </ul>
            <OrderForm onSuccess={() => setIsOrderPlaced(true)} />
          </div>
        )}
      </div>

      {isOrderPlaced && <OrderSuccessModal onClose={handleCloseModal} />}
    </div>
  );
}

export default CartPage;
