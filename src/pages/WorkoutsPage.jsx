import { useSearchParams } from 'react-router-dom';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import EmptyState from '../components/common/EmptyState';
import WorkoutCard from '../components/workout/WorkoutCard';
import usePageTitle from '../hooks/usePageTitle';
import { workouts } from '../data/workouts';
import { WORKOUT_CATEGORIES } from '../data/constants';

export default function WorkoutsPage() {
  usePageTitle('Тренировки');
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'Все';
  const list = category === 'Все' ? workouts : workouts.filter((w) => w.category === category);

  const choose = (c) => setParams(c === 'Все' ? {} : { category: c });

  return (
    <Container>
      <SectionHeader title="Тренировки" subtitle="Выбери программу под свою цель" />
      <div className="filters__cats" role="group" aria-label="Категории тренировок">
        {['Все', ...WORKOUT_CATEGORIES].map((c) => (
          <button key={c} type="button" className={`chip ${c === category ? 'is-active' : ''}`} aria-pressed={c === category} onClick={() => choose(c)}>{c}</button>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState icon="🏋️" title="Нет тренировок в этой категории" />
      ) : (
        <>
          <h2 className="visually-hidden">Список тренировок</h2>
          <div className="grid">{list.map((w) => <WorkoutCard key={w.id} workout={w} />)}</div>
        </>
      )}
    </Container>
  );
}
