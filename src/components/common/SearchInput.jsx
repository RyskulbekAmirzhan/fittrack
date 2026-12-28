import PropTypes from 'prop-types';

export default function SearchInput({ value, onChange, placeholder = 'Поиск...' }) {
  return (
    <div className="search">
      <input
        type="search"
        className="input"
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
SearchInput.propTypes = { value: PropTypes.string.isRequired, onChange: PropTypes.func.isRequired, placeholder: PropTypes.string };
