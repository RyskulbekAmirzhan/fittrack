import { useState } from 'react';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import WeightChart from '../components/common/WeightChart';
import usePageTitle from '../hooks/usePageTitle';
import { addRecord, loadRecords } from '../services/progress';
import { formatDate, todayISO } from '../utils/helpers';
import { isNumeric } from '../utils/validators';

export default function ProgressPage() {
  usePageTitle('Прогресс');
  const [records, setRecords] = useState(loadRecords);
  const [date, setDate] = useState(todayISO());
  const [weight, setWeight] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (!isNumeric(weight) || Number(weight) <= 0) return setError('Введите вес числом, например 72.5');
    setError('');
    addRecord({ id: Date.now(), date, weight: Number(weight), note: note.trim() });
    setRecords(loadRecords());
    setWeight('');
    setNote('');
  };

  const sorted = [...records].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <Container>
      <SectionHeader title="Дневник прогресса" subtitle="Записывай вес и заметки" />
      <form className="form form--inline" onSubmit={submit} noValidate>
        <Input label="Дата" type="date" value={date} onChange={setDate} />
        <Input label="Вес, кг" value={weight} onChange={(v) => { setWeight(v); setError(''); }} error={error} inputMode="decimal" />
        <Input label="Заметка" value={note} onChange={setNote} />
        <Button type="submit">Сохранить</Button>
      </form>

      {sorted.length === 0 ? (
        <EmptyState icon="📈" title="Записей пока нет" />
      ) : (
        <>
          <WeightChart records={sorted} />
          <table className="table">
            <caption>История записей</caption>
            <thead><tr><th scope="col">Дата</th><th scope="col">Вес</th><th scope="col">Заметка</th></tr></thead>
            <tbody>
              {[...sorted].reverse().map((r) => (
                <tr key={r.id}><td>{formatDate(r.date)}</td><td>{r.weight} кг</td><td>{r.note || '—'}</td></tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </Container>
  );
}
