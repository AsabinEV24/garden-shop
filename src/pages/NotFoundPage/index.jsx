import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import digitFour from '../../assets/images/digit-4.svg';
import cactus from '../../assets/images/cactus.png';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.code} role="img" aria-label="404">
          <img src={digitFour} alt="" className={styles.digit} />
          <div className={styles.cactus}>
            <img src={cactus} alt="" />
          </div>
          <img src={digitFour} alt="" className={styles.digit} />
        </div>

        <div className={styles.text}>
          <h1 className={styles.title}>Page Not Found</h1>
          <p className={styles.description}>
            We’re sorry, the page you requested could not be found.
            <br />
            Please go back to the homepage.
          </p>
        </div>

        <Button wide onClick={() => navigate('/')}>
          Go Home
        </Button>
      </div>
    </div>
  );
}

export default NotFoundPage;
