import { Link } from 'react-router-dom';
import styles from './SectionHeader.module.css';

// Блок "h" из макета: заголовок, линия и кнопка "All ..." справа (главная, корзина)
function SectionHeader({ title, linkTo, linkText, as: Heading = 'h2' }) {
  return (
    <div className={styles.header}>
      <Heading className={styles.title}>{title}</Heading>
      <div className={styles.side}>
        <span className={styles.line} />
        {linkTo && (
          <Link to={linkTo} className={styles.link}>
            {linkText}
          </Link>
        )}
      </div>
    </div>
  );
}

export default SectionHeader;
