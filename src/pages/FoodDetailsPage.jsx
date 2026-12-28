import { Link, useParams } from 'react-router-dom';
import Container from '../components/common/Container';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import MealDetails from '../components/product/MealDetails';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { endpoints } from '../services/api';
import { useDiary } from '../context/DiaryContext';

export default function FoodDetailsPage() {
  const { id } = useParams(); // параметр маршрута /foods/:id — всегда строка
  const { data: meals, loading, error, refetch } = useFetch(endpoints.meals);
  const { addMeal } = useDiary();
  const meal = meals?.find((m) => m.id === Number(id));
  usePageTitle(meal ? meal.name : 'Блюдо');

  return (
    <Container>
      <Link to="/foods" className="back">← К каталогу</Link>
      {loading && <Loader />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {meals && !meal && (
        <EmptyState level={1} icon="🔍" title="Блюдо не найдено">
          <Link to="/foods">Вернуться в каталог</Link>
        </EmptyState>
      )}
      {meal && <MealDetails meal={meal} onAdd={addMeal} />}
    </Container>
  );
}
