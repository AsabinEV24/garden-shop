import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories, selectCategories } from '../../store/slices/categoriesSlice';
import Breadcrumbs from '../../components/Breadcrumbs';
import CategoriesList from '../../components/CategoriesList';
import StatusMessage from '../../components/StatusMessage';
import styles from './CategoriesPage.module.css';

function CategoriesPage() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector(selectCategories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <div className={`page ${styles.page}`}>
      <div className="container">
        <Breadcrumbs items={[{ label: 'Main page', to: '/' }, { label: 'Categories' }]} />
        <h1 className="page-title">Categories</h1>
        <StatusMessage status={status} error={error} />
        {status === 'succeeded' && <CategoriesList categories={list} columns={5} />}
      </div>
    </div>
  );
}

export default CategoriesPage;
