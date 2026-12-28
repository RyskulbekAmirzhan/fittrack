import { NavLink } from 'react-router-dom';
import PropTypes from 'prop-types';

// NavLink сам добавляет класс "active" на ссылку текущей страницы
export default function Navigation({ items, onNavigate }) {
  return (
    <nav className="nav" aria-label="Главное меню">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <NavLink to={item.link} end={item.link === '/'} onClick={onNavigate}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
Navigation.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number.isRequired, label: PropTypes.string.isRequired, link: PropTypes.string.isRequired })).isRequired,
  onNavigate: PropTypes.func,
};
