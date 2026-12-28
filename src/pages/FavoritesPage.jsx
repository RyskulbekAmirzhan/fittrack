import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import MealList from '../components/product/MealList';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { endpoints } from '../services/api';
import { useDiary } from '../context/DiaryContext';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoritesPage() {
  usePageTitle('Избранное');
  const { data: meals, loading, error, refetch } = useFetch(endpoints.meals);
  const { addMeal } = useDiary();
  const { ids, isFavorite, toggleFavorite } = useFavorites();
  const favorites = meals ? meals.filter((m) => ids.includes(m.id)) : [];

  return (
    <Container>
      <SectionHeader title="Избранное" />
      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {meals && favorites.length === 0 && (
        <EmptyState icon="♡" title="Пока ничего нет">
          <Link to="/foods">Выбрать блюда</Link>
        </EmptyState>
      )}
      {favorites.length > 0 && (
        <>
          <h2 className="visually-hidden">Список избранных блюд</h2>
          <MealList meals={favorites} isFavorite={isFavorite} onAdd={addMeal} onToggleFavorite={toggleFavorite} />
        </>
      )}
    </Container>
  );
}
