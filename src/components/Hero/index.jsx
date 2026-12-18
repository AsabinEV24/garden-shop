import { useNavigate } from 'react-router-dom';
import Button from '../Button';
import styles from './Hero.module.css';

function Hero() {
  const navigate = useNavigate();

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>
          Amazing Discounts
          <br />
          on Garden Products!
        </h1>
        <Button wide onClick={() => navigate('/sales')}>
          Check out
        </Button>
      </div>
    </section>
  );
}

export default Hero;
