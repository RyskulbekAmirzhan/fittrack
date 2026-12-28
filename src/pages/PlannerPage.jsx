import { useState } from 'react';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Select from '../components/common/Select';
import Button from '../components/common/Button';
import usePageTitle from '../hooks/usePageTitle';
import useLocalStorage from '../hooks/useLocalStorage';
import { workouts } from '../data/workouts';

const DAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
const dayOptions = DAYS.map((d) => ({ value: d, label: d }));
const workoutOptions = workouts.map((w) => ({ value: String(w.id), label: w.title }));

// График тренировок на неделю. Хранится в localStorage через useLocalStorage
export default function PlannerPage() {
  usePageTitle('План тренировок');
  const [plan, setPlan] = useLocalStorage('fittrack_plan', []);
  const [day, setDay] = useState(DAYS[0]);
  const [workoutId, setWorkoutId] = useState(workoutOptions[0].value);

  const add = (event) => {
    event.preventDefault();
    setPlan((prev) => [...prev, { id: Date.now(), day, workoutId: Number(workoutId) }]);
  };
  const remove = (id) => setPlan((prev) => prev.filter((p) => p.id !== id));

  return (
    <Container>
      <SectionHeader title="График тренировок" subtitle="Запланируй неделю" />
      <form className="form form--inline" onSubmit={add}>
        <Select label="День" options={dayOptions} value={day} onChange={setDay} />
        <Select label="Тренировка" options={workoutOptions} value={workoutId} onChange={setWorkoutId} />
        <Button type="submit">Добавить</Button>
      </form>

      <div className="week">
        {DAYS.map((d) => {
          const items = plan.filter((p) => p.day === d);
          return (
            <section key={d} className="week__day" aria-label={d}>
              <h2 className="week__title">{d}</h2>
              {items.length === 0 && <p className="muted">Отдых</p>}
              <ul>
                {items.map((p) => {
                  const w = workouts.find((x) => x.id === p.workoutId);
                  return (
                    <li key={p.id}>
                      <span>{w?.emoji} {w?.title}</span>
                      <button type="button" aria-label={`Убрать ${w?.title} из дня ${d}`} onClick={() => remove(p.id)}>✕</button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </Container>
  );
}
