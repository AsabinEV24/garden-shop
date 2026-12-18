import CategoryCard from '../CategoryCard';
import styles from './CategoriesList.module.css';

// columns: 4 — главная, 5 — страница всех категорий
function CategoriesList({ categories, columns = 4 }) {
  return (
    <ul className={`${styles.list} ${columns === 5 ? styles.five : ''}`}>
      {categories.map((category) => (
        <li key={category.id}>
          <CategoryCard category={category} />
        </li>
      ))}
    </ul>
  );
}

export default CategoriesList;
