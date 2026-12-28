import { Link, useParams } from 'react-router-dom';
import Container from '../components/common/Container';
import EmptyState from '../components/common/EmptyState';
import CoverImage from '../components/common/CoverImage';
import Badge from '../components/common/Badge';
import RestTimer from '../components/workout/RestTimer';
import usePageTitle from '../hooks/usePageTitle';
import { workouts } from '../data/workouts';

export default function WorkoutDetailsPage() {
  const { id } = useParams();
  const workout = workouts.find((w) => w.id === Number(id));
  usePageTitle(workout ? workout.title : 'Тренировка');

  if (!workout) {
    return (
      <Container>
        <EmptyState level={1} icon="🔍" title="Тренировка не найдена">
          <Link to="/workouts">К списку тренировок</Link>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container>
      <Link to="/workouts" className="back">← Все тренировки</Link>
      <article className="details">
        <CoverImage src={workout.imageUrl} alt={workout.title} emoji={workout.emoji} className="details__cover" />
        <div className="details__info">
          <Badge tone="orange">{workout.category}</Badge>
          <h1>{workout.title}</h1>
          <p>{workout.description}</p>
          <p>⏱ {workout.duration} мин · 🔥 {workout.calories} ккал</p>
          <h2>Упражнения</h2>
          <ol className="exercises">
            {workout.exercises.map((e) => <li key={e}>{e}</li>)}
          </ol>
          <h2>Таймер отдыха</h2>
          <RestTimer seconds={60} />
        </div>
      </article>
    </Container>
  );
}
