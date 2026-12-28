import PropTypes from 'prop-types';
import QuantitySelector from '../common/QuantitySelector';
import Button from '../common/Button';

export default function DiaryItem({ entry, onQuantityChange, onRemove }) {
  const { meal, quantity } = entry;
  return (
    <li className="diary-item">
      <span className="diary-item__emoji" aria-hidden="true">{meal.emoji}</span>
      <div className="diary-item__info">
        <strong>{meal.name}</strong>
        <small>{meal.calories} ккал · Б {meal.protein} · Ж {meal.fat} · У {meal.carbs} (за порцию)</small>
      </div>
      <QuantitySelector value={quantity} onChange={(q) => onQuantityChange(meal.id, q)} />
      <span className="diary-item__sum">{meal.calories * quantity} ккал</span>
      <Button variant="ghost" size="sm" aria-label={`Удалить ${meal.name}`} onClick={() => onRemove(meal.id)}>✕</Button>
    </li>
  );
}
DiaryItem.propTypes = {
  entry: PropTypes.shape({
    meal: PropTypes.shape({ id: PropTypes.number.isRequired, name: PropTypes.string.isRequired, emoji: PropTypes.string, calories: PropTypes.number.isRequired, protein: PropTypes.number.isRequired, fat: PropTypes.number.isRequired, carbs: PropTypes.number.isRequired }).isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
  onQuantityChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
