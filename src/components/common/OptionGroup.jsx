import PropTypes from 'prop-types';

// Группа радиокнопок (multiple=false) или чекбоксов (multiple=true).
// Для радио value — строка, для чекбоксов — массив выбранных значений.
export default function OptionGroup({ legend, name, options, value, onChange, multiple = false, error }) {
  const isChecked = (v) => (multiple ? value.includes(v) : value === v);

  const handleChange = (v) => {
    if (!multiple) return onChange(v);
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  };

  return (
    <fieldset className={`field options ${error ? 'field--error' : ''}`}>
      <legend>{legend}</legend>
      <div className="options__list">
        {options.map((o) => (
          <label key={o.value} className="options__item">
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={o.value}
              checked={isChecked(o.value)}
              onChange={() => handleChange(o.value)}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
OptionGroup.propTypes = {
  legend: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string.isRequired, label: PropTypes.string.isRequired })).isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]).isRequired,
  onChange: PropTypes.func.isRequired,
  multiple: PropTypes.bool,
  error: PropTypes.string,
};
