import PropTypes from 'prop-types';

export default function FavoriteButton({ active, onToggle, label }) {
  return (
    <button
      type="button"
      className={`fav ${active ? 'fav--on' : ''}`}
      aria-pressed={active}
      aria-label={active ? `Убрать «${label}» из избранного` : `Добавить «${label}» в избранное`}
      onClick={onToggle}
    >
      {active ? '♥' : '♡'}
    </button>
  );
}
FavoriteButton.propTypes = { active: PropTypes.bool.isRequired, onToggle: PropTypes.func.isRequired, label: PropTypes.string.isRequired };
