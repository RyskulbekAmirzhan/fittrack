import PropTypes from 'prop-types';

// Счётчик порций. min=1: уменьшить ниже нельзя; удаление делается отдельной кнопкой
export default function QuantitySelector({ value, onChange, min = 1, max = 20 }) {
  return (
    <div className="qty" role="group" aria-label="Количество порций">
      <button type="button" aria-label="Меньше" disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label="Больше" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </div>
  );
}
QuantitySelector.propTypes = { value: PropTypes.number.isRequired, onChange: PropTypes.func.isRequired, min: PropTypes.number, max: PropTypes.number };
