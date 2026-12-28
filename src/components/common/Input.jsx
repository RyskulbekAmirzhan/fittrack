import { forwardRef, useId, useState } from 'react';
import PropTypes from 'prop-types';

// Универсальное поле: label + input + ошибка.
// Если передан value, поле управляемое (значение хранит родитель), иначе неуправляемое (хранит сам input).
// forwardRef отдаёт родителю доступ к DOM-элементу (ref.current.focus()).
const Input = forwardRef(function Input(
  { label, type = 'text', value, defaultValue, onChange, error, hint, name, ...rest },
  ref
) {
  const id = useId();
  const [shown, setShown] = useState(false);
  const isPassword = type === 'password';
  const controlled = value !== undefined;

  const handleChange = (event) => onChange?.(event.target.value, event);
  const valueProps = controlled ? { value } : { defaultValue };

  return (
    <div className={`field ${error ? 'field--error' : ''}`}>
      {label && <label htmlFor={id}>{label}</label>}
      <div className="field__row">
        <input
          id={id}
          ref={ref}
          name={name}
          type={isPassword && shown ? 'text' : type}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-err` : undefined}
          className="input"
          {...valueProps}
          {...rest}
        />
        {isPassword && (
          <button type="button" className="field__toggle" onClick={() => setShown((s) => !s)}>
            {shown ? 'Скрыть' : 'Показать'}
          </button>
        )}
      </div>
      {hint && !error && <p className="field__hint">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Input.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  error: PropTypes.string,
  hint: PropTypes.string,
  name: PropTypes.string,
};

export default Input;
