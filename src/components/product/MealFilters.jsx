import PropTypes from 'prop-types';
import SearchInput from '../common/SearchInput';
import { MEAL_CATEGORIES, SORT_OPTIONS } from '../../data/constants';

const CATEGORIES = ['Все', ...MEAL_CATEGORIES];

// Все значения фильтров хранятся в адресной строке (useSearchParams на странице),
// компонент только показывает их и сообщает об изменениях
export default function MealFilters({ query, category, sort, onQueryChange, onCategoryChange, onSortChange }) {
  return (
    <div className="filters">
      <SearchInput value={query} onChange={onQueryChange} placeholder="Поиск блюда" />
      <div className="filters__cats" role="group" aria-label="Категории">
        {CATEGORIES.map((c) => (
          <button key={c} type="button" className={`chip ${c === category ? 'is-active' : ''}`} aria-pressed={c === category} onClick={() => onCategoryChange(c)}>
            {c}
          </button>
        ))}
      </div>
      <select className="input filters__sort" aria-label="Сортировка" value={sort} onChange={(e) => onSortChange(e.target.value)}>
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
MealFilters.propTypes = {
  query: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  sort: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
  onSortChange: PropTypes.func.isRequired,
};
