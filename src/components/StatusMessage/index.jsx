import styles from './StatusMessage.module.css';

// Сообщение о загрузке / ошибке / пустом списке
function StatusMessage({ status, error, children }) {
  if (status === 'loading') {
    return (
      <div className={styles.wrapper}>
        <span className={styles.loader} aria-label="Loading" />
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className={`${styles.wrapper} ${styles.error}`}>
        Failed to load data{error ? `: ${error}` : ''}. Make sure the backend is running on port 3333.
      </div>
    );
  }

  return children ? <div className={styles.wrapper}>{children}</div> : null;
}

export default StatusMessage;
