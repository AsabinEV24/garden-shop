import { useEffect, useRef, useState } from 'react';
import { SORT_OPTIONS } from '../../constants';
import chevronDown from '../../assets/icons/chevron-down.svg';
import chevronUp from '../../assets/icons/chevron-up.svg';
import checkIcon from '../../assets/icons/check.svg';
import styles from './ProductsFilter.module.css';

// Выпадающий список "sort" из макета (вместо нативного select)
function SortSelect({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);
  const current = SORT_OPTIONS.find((option) => option.value === value) ?? SORT_OPTIONS[0];

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleClick = (event) => {
      if (!rootRef.current?.contains(event.target)) setIsOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const select = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className={styles.sort} ref={rootRef}>
      <button
        type="button"
        className={styles.sortButton}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Sorted"
      >
        <span className={styles.sortValue}>{current.label}</span>
        <img src={isOpen ? chevronUp : chevronDown} alt="" width="20" height="20" />
      </button>

      {isOpen && (
        <ul className={styles.sortList} role="listbox">
          {SORT_OPTIONS.map((option) => (
            <li key={option.value} role="option" aria-selected={option.value === value}>
              <button
                type="button"
                className={`${styles.sortOption} ${
                  option.value === value ? styles.sortOptionActive : ''
                }`}
                onClick={() => select(option.value)}
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Контролируемый фильтр: значения хранит родитель (ProductsCatalog)
function ProductsFilter({ filters, onChange, showDiscountFilter = true }) {
  const update = (name, value) => onChange({ ...filters, [name]: value });

  const handleInput = (event) => update(event.target.name, event.target.value);

  return (
    <form className={styles.filter} onSubmit={(event) => event.preventDefault()}>
      <div className={styles.group}>
        <span className={styles.label}>Price</span>
        <input
          type="number"
          name="priceFrom"
          min="0"
          placeholder="from"
          value={filters.priceFrom}
          onChange={handleInput}
          className={styles.input}
          aria-label="Price from"
        />
        <input
          type="number"
          name="priceTo"
          min="0"
          placeholder="to"
          value={filters.priceTo}
          onChange={handleInput}
          className={styles.input}
          aria-label="Price to"
        />
      </div>

      {showDiscountFilter && (
        <label className={styles.group}>
          <span className={styles.label}>Discounted items</span>
          <input
            type="checkbox"
            checked={filters.onlyDiscount}
            onChange={(event) => update('onlyDiscount', event.target.checked)}
            className="visually-hidden"
          />
          <span
            className={`${styles.checkbox} ${filters.onlyDiscount ? styles.checkboxActive : ''}`}
            aria-hidden="true"
          >
            {filters.onlyDiscount && <img src={checkIcon} alt="" width="24" height="24" />}
          </span>
        </label>
      )}

      <div className={styles.group}>
        <span className={styles.label}>Sorted</span>
        <SortSelect value={filters.sort} onChange={(value) => update('sort', value)} />
      </div>
    </form>
  );
}

export default ProductsFilter;
