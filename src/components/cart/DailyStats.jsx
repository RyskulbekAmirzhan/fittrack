import PropTypes from 'prop-types';
import StatCard from '../common/StatCard';
import { DAILY_GOALS } from '../../data/constants';

export default function DailyStats({ totals, goals = DAILY_GOALS }) {
  return (
    <section className="stats" aria-label="Итого за день">
      <StatCard label="Калории" value={totals.calories} goal={goals.calories} unit="ккал" />
      <StatCard label="Белки" value={totals.protein} goal={goals.protein} unit="г" />
      <StatCard label="Жиры" value={totals.fat} goal={goals.fat} unit="г" />
      <StatCard label="Углеводы" value={totals.carbs} goal={goals.carbs} unit="г" />
    </section>
  );
}
DailyStats.propTypes = {
  goals: PropTypes.shape({ calories: PropTypes.number, protein: PropTypes.number, fat: PropTypes.number, carbs: PropTypes.number }),
  totals: PropTypes.shape({ calories: PropTypes.number, protein: PropTypes.number, fat: PropTypes.number, carbs: PropTypes.number }).isRequired,
};
