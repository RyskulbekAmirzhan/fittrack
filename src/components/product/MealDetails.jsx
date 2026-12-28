import PropTypes from 'prop-types';
import CoverImage from '../common/CoverImage';
import Badge from '../common/Badge';
import RatingStars from '../common/RatingStars';
import Button from '../common/Button';
import Tabs from '../patterns/Tabs';
import { mealShape } from '../../utils/shapes';

export default function MealDetails({ meal, onAdd }) {
  return (
    <article className="details">
      <CoverImage src={meal.imageUrl} alt={meal.name} emoji={meal.emoji} className="details__cover" />
      <div className="details__info">
        <Badge tone="gray">{meal.category}</Badge>
        <h1>{meal.name}</h1>
        <RatingStars rating={meal.rating} reviewsCount={meal.reviewsCount} />
        <Tabs defaultValue="nutrition">
          <Tabs.List label="Информация о блюде">
            <Tabs.Tab value="nutrition">Пищевая ценность</Tabs.Tab>
            <Tabs.Tab value="description">Описание</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="nutrition">
            <table className="table">
              <caption>Пищевая ценность, {meal.grams} г</caption>
              <tbody>
                <tr><th scope="row">Калории</th><td>{meal.calories} ккал</td></tr>
                <tr><th scope="row">Белки</th><td>{meal.protein} г</td></tr>
                <tr><th scope="row">Жиры</th><td>{meal.fat} г</td></tr>
                <tr><th scope="row">Углеводы</th><td>{meal.carbs} г</td></tr>
              </tbody>
            </table>
          </Tabs.Panel>
          <Tabs.Panel value="description">{meal.description}</Tabs.Panel>
        </Tabs>
        <Button onClick={() => onAdd(meal)}>Добавить в дневник</Button>
      </div>
    </article>
  );
}
MealDetails.propTypes = { meal: mealShape.isRequired, onAdd: PropTypes.func.isRequired };
