import PropTypes from 'prop-types';
import MealCard from './MealCard';
import EmptyState from '../common/EmptyState';
import { mealShape } from '../../utils/shapes';

// Список карточек. Загрузку и ошибку показывает страница, здесь только «пусто» и сетка
export default function MealList({ meals, isFavorite, onAdd, onToggleFavorite, emptyText }) {
  if (meals.length === 0) {
    return <EmptyState title="Ничего не найдено">{emptyText && <p>{emptyText}</p>}</EmptyState>;
  }
  return (
    <div className="grid">
      {meals.map((meal) => (
        <MealCard key={meal.id} meal={meal} isFavorite={isFavorite(meal.id)} onAdd={onAdd} onToggleFavorite={onToggleFavorite} />
      ))}
    </div>
  );
}
MealList.propTypes = {
  meals: PropTypes.arrayOf(mealShape).isRequired,
  isFavorite: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
  emptyText: PropTypes.string,
};
