import PropTypes from 'prop-types';

// Показатель с полосой выполнения нормы
export default function StatCard({ label, value, goal, unit }) {
  const percent = goal ? Math.min(100, Math.round((value / goal) * 100)) : 0;
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <strong className="stat__value">
        {Math.round(value)} <small>{unit}</small>
      </strong>
      {goal ? (
        <>
          <div className="stat__bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${label}: ${percent}% нормы`}>
            <span style={{ width: `${percent}%` }} />
          </div>
          <small className="stat__goal">из {goal} {unit}</small>
        </>
      ) : null}
    </div>
  );
}
StatCard.propTypes = { label: PropTypes.string.isRequired, value: PropTypes.number.isRequired, goal: PropTypes.number, unit: PropTypes.string.isRequired };
