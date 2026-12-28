import { useId } from 'react';
import PropTypes from 'prop-types';

// options: [{ value, label }]
export default function Select({ label, options, value, onChange, error, placeholder, name, ...rest }) {
  const id = useId();
  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <select
        id={id}
        name={name}
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value, e)}
        aria-invalid={Boolean(error)}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
Select.propTypes = {
  label: PropTypes.string,
  options: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string.isRequired, label: PropTypes.string.isRequired })).isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  placeholder: PropTypes.string,
  name: PropTypes.string,
};
