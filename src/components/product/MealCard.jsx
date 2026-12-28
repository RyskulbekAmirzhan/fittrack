import { memo } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import Card from '../common/Card';
import CoverImage from '../common/CoverImage';
import Badge from '../common/Badge';
import RatingStars from '../common/RatingStars';
import Button from '../common/Button';
import FavoriteButton from '../common/FavoriteButton';
import { mealShape } from '../../utils/shapes';

// memo: карточка перерисовывается, только если изменились её props.
// Поэтому onAdd и onToggleFavorite в родителе обёрнуты в useCallback.
function MealCard({ meal, isFavorite, onAdd, onToggleFavorite }) {
  return (
    <Card as="article" className="meal-card">
      <div className="meal-card__media">
        <CoverImage src={meal.imageUrl} alt={meal.name} emoji={meal.emoji} />
        <div className="meal-card__fav">
          <FavoriteButton active={isFavorite} label={meal.name} onToggle={() => onToggleFavorite(meal.id)} />
        </div>
      </div>
      <div className="meal-card__body">
        <Badge tone="gray">{meal.category}</Badge>
        <h3><Link to={`/foods/${meal.id}`}>{meal.name}</Link></h3>
        <RatingStars rating={meal.rating} reviewsCount={meal.reviewsCount} />
        <p className="meal-card__kcal"><strong>{meal.calories}</strong> ккал · {meal.grams} г</p>
        <p className="meal-card__bju">Б {meal.protein} · Ж {meal.fat} · У {meal.carbs}</p>
        <Button onClick={() => onAdd(meal)}>В дневник</Button>
      </div>
    </Card>
  );
}
MealCard.propTypes = {
  meal: mealShape.isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onAdd: PropTypes.func.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
};

export default memo(MealCard);
