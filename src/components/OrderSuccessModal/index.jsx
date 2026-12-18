import { useEffect } from 'react';
import closeIcon from '../../assets/icons/close-white.svg';
import styles from './OrderSuccessModal.module.css';

function OrderSuccessModal({ onClose }) {
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-success-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.content}>
          <h2 id="order-success-title" className={styles.title}>
            Congratulations!
          </h2>
          <div className={styles.text}>
            <p>Your order has been successfully placed on the website.</p>
            <p>A manager will contact you shortly to confirm your order.</p>
          </div>
        </div>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          <img src={closeIcon} alt="" width="44" height="44" />
        </button>
      </div>
    </div>
  );
}

export default OrderSuccessModal;
