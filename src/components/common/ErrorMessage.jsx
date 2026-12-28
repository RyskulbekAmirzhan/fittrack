import PropTypes from 'prop-types';
import Button from './Button';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <p>⚠️ {message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Повторить
        </Button>
      )}
    </div>
  );
}
ErrorMessage.propTypes = { message: PropTypes.string.isRequired, onRetry: PropTypes.func };
