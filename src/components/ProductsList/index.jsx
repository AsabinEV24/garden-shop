import ProductCard from '../ProductCard';
import styles from './ProductsList.module.css';

function ProductsList({ products }) {
  if (!products.length) {
    return <p className={styles.empty}>No products found</p>;
  }

  return (
    <ul className={styles.list}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}

export default ProductsList;
