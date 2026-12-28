import PropTypes from 'prop-types';

// Универсальная карточка: всё содержимое приходит через children (композиция)
export default function Card({ children, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag className={`card ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
Card.propTypes = { children: PropTypes.node, className: PropTypes.string, as: PropTypes.elementType };
