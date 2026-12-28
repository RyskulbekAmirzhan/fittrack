import { Link } from 'react-router-dom';
import Card from '../common/Card';
import CoverImage from '../common/CoverImage';
import Badge from '../common/Badge';
import { workoutShape } from '../../utils/shapes';

export default function WorkoutCard({ workout }) {
  return (
    <Card as="article" className="meal-card">
      <div className="meal-card__media">
        <CoverImage src={workout.imageUrl} alt={workout.title} emoji={workout.emoji} />
      </div>
      <div className="meal-card__body">
        <Badge tone="orange">{workout.category}</Badge>
        <h3><Link to={`/workouts/${workout.id}`}>{workout.title}</Link></h3>
        <p>⏱ {workout.duration} мин · 🔥 {workout.calories} ккал</p>
        <p className="stars" role="img" aria-label={`Сложность ${workout.level} из 5`}>{'●'.repeat(workout.level)}{'○'.repeat(5 - workout.level)}</p>
      </div>
    </Card>
  );
}
WorkoutCard.propTypes = { workout: workoutShape.isRequired };
