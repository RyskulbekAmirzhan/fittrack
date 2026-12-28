import PropTypes from 'prop-types';

// Описание объектов для PropTypes. Лежит отдельно, чтобы им пользовались разные компоненты
export const mealShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  emoji: PropTypes.string,
  category: PropTypes.string.isRequired,
  grams: PropTypes.number.isRequired,
  calories: PropTypes.number.isRequired,
  protein: PropTypes.number.isRequired,
  fat: PropTypes.number.isRequired,
  carbs: PropTypes.number.isRequired,
  rating: PropTypes.number.isRequired,
  reviewsCount: PropTypes.number.isRequired,
  imageUrl: PropTypes.string,
});

export const workoutShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  duration: PropTypes.number.isRequired,
  calories: PropTypes.number.isRequired,
  level: PropTypes.number.isRequired,
  emoji: PropTypes.string,
  imageUrl: PropTypes.string,
  description: PropTypes.string,
  exercises: PropTypes.arrayOf(PropTypes.string),
});
