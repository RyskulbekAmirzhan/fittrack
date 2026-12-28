import { Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import { loadRecords } from '../../services/progress';
import { formatDate } from '../../utils/helpers';

export default function ProfileHistory() {
  const records = loadRecords();
  return (
    <>
      <h1>История записей</h1>
      {records.length === 0 ? (
        <EmptyState icon="📈" title="Записей пока нет"><Link to="/progress">Добавить запись</Link></EmptyState>
      ) : (
        <ul className="history">
          {[...records].reverse().map((r) => (
            <li key={r.id}>{formatDate(r.date)} · <strong>{r.weight} кг</strong> {r.note && `· ${r.note}`}</li>
          ))}
        </ul>
      )}
    </>
  );
}
