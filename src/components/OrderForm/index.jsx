import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { api } from '../../api';
import { contactRules } from '../../constants/validation';
import { selectCartCount, selectCartItems, selectCartTotal } from '../../store/slices/cartSlice';
import { formatTotal } from '../../utils';
import Button from '../Button';
import FormInput from '../FormInput';
import styles from './OrderForm.module.css';

// Блок "Order details" в корзине (POST /order/send)
function OrderForm({ onSuccess }) {
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  const [error, setError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async (data) => {
    setError(false);
    try {
      await api.sendOrder({
        ...data,
        products: items.map(({ id, quantity }) => ({ id, quantity })),
      });
      reset();
      onSuccess();
    } catch {
      setError(true);
    }
  };

  return (
    <aside className={styles.order}>
      <div className={styles.summary}>
        <h2 className={styles.title}>Order details</h2>
        <div>
          <p className={styles.count}>
            {count} {count === 1 ? 'item' : 'items'}
          </p>
          <div className={styles.total}>
            <span className={styles.totalLabel}>Total</span>
            <span className={styles.totalValue}>{formatTotal(total)}</span>
          </div>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormInput placeholder="Name" error={errors.name} {...register('name', contactRules.name)} />
        <FormInput
          type="tel"
          placeholder="Phone number"
          error={errors.phone}
          {...register('phone', contactRules.phone)}
        />
        <FormInput
          type="email"
          placeholder="Email"
          error={errors.email}
          {...register('email', contactRules.email)}
        />
        <Button type="submit" className={styles.submit} disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Order'}
        </Button>
        {error && <p className={styles.error}>Failed to send the order. Please try again.</p>}
      </form>
    </aside>
  );
}

export default OrderForm;
