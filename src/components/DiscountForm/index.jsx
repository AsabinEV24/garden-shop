import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '../../api';
import { contactRules } from '../../constants/validation';
import Button from '../Button';
import FormInput from '../FormInput';
import discountImage from '../../assets/images/discount.png';
import styles from './DiscountForm.module.css';

// Блок "5% off on the first order" на главной (POST /sale/send)
function DiscountForm() {
  const [status, setStatus] = useState('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ mode: 'onTouched' });

  const onSubmit = async (data) => {
    try {
      await api.sendSaleRequest(data);
      setStatus('succeeded');
      reset();
    } catch {
      setStatus('failed');
    }
  };

  const isDone = status === 'succeeded';

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.banner}>
          <h2 className={styles.title}>5% off on the first order</h2>

          <div className={styles.content}>
            <img src={discountImage} alt="" className={styles.image} width="748" height="360" />

            <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
              <FormInput
                variant="dark"
                placeholder="Name"
                error={errors.name}
                {...register('name', contactRules.name)}
              />
              <FormInput
                variant="dark"
                type="tel"
                placeholder="Phone number"
                error={errors.phone}
                {...register('phone', contactRules.phone)}
              />
              <FormInput
                variant="dark"
                type="email"
                placeholder="Email"
                error={errors.email}
                {...register('email', contactRules.email)}
              />
              <Button
                type="submit"
                variant={isDone ? 'lightDone' : 'light'}
                className={styles.submit}
                disabled={isSubmitting || isDone}
              >
                {isDone ? 'Request Submitted' : 'Get a discount'}
              </Button>
              {status === 'failed' && (
                <p className={styles.error}>Something went wrong. Please try again.</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DiscountForm;
