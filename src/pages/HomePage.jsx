import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import MealList from '../components/product/MealList';
import TestimonialCard from '../components/common/TestimonialCard';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { endpoints } from '../services/api';
import { topRated } from '../utils/meals';
import { testimonials } from '../data/testimonials';
import { useDiary } from '../context/DiaryContext';
import { useFavorites } from '../context/FavoritesContext';

export default function HomePage() {
  usePageTitle('Главная');
  const { data: meals, loading, error, refetch } = useFetch(endpoints.meals);
  const { addMeal } = useDiary();
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <>
      <section className="hero">
        <Container>
          <h1>Считай КБЖУ. Тренируйся. Расти.</h1>
          <p>FitTrack объединяет дневник питания, график тренировок и журнал прогресса в одном месте.</p>
          <div className="hero__actions">
            <Link to="/foods" className="btn btn--primary">Выбрать блюда</Link>
            <Link to="/workouts" className="btn btn--secondary">Тренировки</Link>
          </div>
        </Container>
      </section>

      <Container>
        <SectionHeader level={2} title="Лучшие блюда" subtitle="Самые высокие оценки пользователей" />
        {loading && <Loader />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}
        {meals && <MealList meals={topRated(meals, 3)} isFavorite={isFavorite} onAdd={addMeal} onToggleFavorite={toggleFavorite} />}

        <SectionHeader level={2} title="Отзывы" />
        <div className="grid">
          {testimonials.map((t) => <TestimonialCard key={t.id} {...t} />)}
        </div>
      </Container>
    </>
  );
}
