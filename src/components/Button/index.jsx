import styles from './Button.module.css';

// variant: primary — зелёная, done — "Added" (белая с чёрной рамкой),
// light — белая на зелёном фоне, lightDone — "Request Submitted"
// wide — увеличенные боковые отступы (56px), как у Check out / Go Home
function Button({ variant = 'primary', wide = false, className = '', children, ...props }) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant]} ${wide ? styles.wide : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
