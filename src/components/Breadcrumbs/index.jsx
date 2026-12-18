import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import styles from './Breadcrumbs.module.css';

// items: [{ label, to? }] — последний элемент без ссылки (текущая страница)
function Breadcrumbs({ items }) {
  return (
    <nav className={styles.breadcrumbs} aria-label="Breadcrumbs">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <Fragment key={item.label}>
            {isLast || !item.to ? (
              <span className={`${styles.item} ${styles.current}`}>{item.label}</span>
            ) : (
              <Link to={item.to} className={styles.item}>
                {item.label}
              </Link>
            )}
            {!isLast && <span className={styles.divider} />}
          </Fragment>
        );
      })}
    </nav>
  );
}

export default Breadcrumbs;
