import minusIcon from '../../assets/icons/minus.svg';
import plusIcon from '../../assets/icons/plus.svg';
import styles from './Counter.module.css';

function Counter({ value, onDecrement, onIncrement, min = 1 }) {
  return (
    <div className={styles.counter}>
      <button
        type="button"
        className={styles.button}
        onClick={onDecrement}
        disabled={value <= min}
        aria-label="Decrease"
      >
        <img src={minusIcon} alt="" width="24" height="24" />
      </button>
      <span className={styles.value}>{value}</span>
      <button type="button" className={styles.button} onClick={onIncrement} aria-label="Increase">
        <img src={plusIcon} alt="" width="24" height="24" />
      </button>
    </div>
  );
}

export default Counter;
