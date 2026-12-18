import { forwardRef } from 'react';
import styles from './FormInput.module.css';

// Поле формы для react-hook-form: принимает ref и пропсы из register()
// variant: light — серая рамка на белом, dark — белая рамка на зелёном фоне
const FormInput = forwardRef(function FormInput({ error, variant = 'light', ...props }, ref) {
  return (
    <div className={styles.field}>
      <input
        ref={ref}
        className={`${styles.input} ${styles[variant]} ${error ? styles.invalid : ''}`}
        aria-invalid={Boolean(error)}
        {...props}
      />
      {error && <span className={`${styles.error} ${styles[`${variant}Error`]}`}>{error.message}</span>}
    </div>
  );
});

export default FormInput;
