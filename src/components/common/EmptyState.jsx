import PropTypes from 'prop-types';

// level: уровень заголовка. На странице 404 это главный заголовок (h1), внутри страниц h2
export default function EmptyState({ icon = '🍽️', title, level = 2, children }) {
  const Heading = `h${level}`;
  return (
    <div className="state">
      <div className="state__icon" aria-hidden="true">{icon}</div>
      <Heading className="state__title">{title}</Heading>
      {children}
    </div>
  );
}
EmptyState.propTypes = { icon: PropTypes.string, title: PropTypes.string.isRequired, level: PropTypes.oneOf([1, 2, 3]), children: PropTypes.node };
