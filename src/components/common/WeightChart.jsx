import PropTypes from 'prop-types';

// Простой график веса на SVG без внешних библиотек
export default function WeightChart({ records }) {
  const W = 600;
  const H = 180;
  const PAD = 24;
  const weights = records.map((r) => r.weight);
  const min = Math.min(...weights) - 1;
  const max = Math.max(...weights) + 1;
  const x = (i) => (records.length === 1 ? W / 2 : PAD + (i * (W - PAD * 2)) / (records.length - 1));
  const y = (w) => H - PAD - ((w - min) / (max - min)) * (H - PAD * 2);
  const points = records.map((r, i) => `${x(i)},${y(r.weight)}`).join(' ');

  return (
    <svg className="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="График изменения веса">
      <polyline points={points} fill="none" stroke="currentColor" strokeWidth="3" />
      {records.map((r, i) => (
        <g key={r.id}>
          <circle cx={x(i)} cy={y(r.weight)} r="5" fill="currentColor" />
          <text x={x(i)} y={y(r.weight) - 10} textAnchor="middle" fontSize="12" fill="currentColor">{r.weight}</text>
        </g>
      ))}
    </svg>
  );
}
WeightChart.propTypes = { records: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number, weight: PropTypes.number.isRequired })).isRequired };
