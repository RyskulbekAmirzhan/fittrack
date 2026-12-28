import PropTypes from 'prop-types';
import DiaryItem from './DiaryItem';

export default function DiaryList({ entries, onQuantityChange, onRemove }) {
  return (
    <ul className="diary-list">
      {entries.map((entry) => (
        <DiaryItem key={entry.meal.id} entry={entry} onQuantityChange={onQuantityChange} onRemove={onRemove} />
      ))}
    </ul>
  );
}
DiaryList.propTypes = {
  entries: PropTypes.arrayOf(PropTypes.object).isRequired,
  onQuantityChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};
