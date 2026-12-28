import { useState } from 'react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import useLocalStorage from '../../hooks/useLocalStorage';
import { DAILY_GOALS } from '../../data/constants';
import { isNumeric } from '../../utils/validators';

export default function ProfileGoals() {
  const [goals, setGoals] = useLocalStorage('fittrack_goals', DAILY_GOALS);
  const [draft, setDraft] = useState(() => Object.fromEntries(Object.entries(goals).map(([k, v]) => [k, String(v)])));
  const [saved, setSaved] = useState(false);
  const labels = { calories: 'Калории, ккал', protein: 'Белки, г', fat: 'Жиры, г', carbs: 'Углеводы, г' };

  const errorFor = (value) => (isNumeric(value) && Number(value) > 0 ? '' : 'Введите число больше нуля');
  const isValid = Object.values(draft).every((v) => !errorFor(v));

  const save = (event) => {
    event.preventDefault();
    if (!isValid) return;
    setGoals(Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, Number(v)])));
    setSaved(true);
  };

  return (
    <>
      <h1>Цели на день</h1>
      <form className="form" onSubmit={save}>
        {Object.keys(labels).map((key) => (
          <Input key={key} label={labels[key]} value={draft[key]} error={errorFor(draft[key])} inputMode="decimal" onChange={(v) => { setDraft({ ...draft, [key]: v }); setSaved(false); }} />
        ))}
        <Button type="submit" disabled={!isValid}>Сохранить</Button>
        {saved && <p role="status" className="notice">Цели сохранены</p>}
      </form>
    </>
  );
}
