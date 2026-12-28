import PropTypes from 'prop-types';

export default function Container({ children, className = '' }) {
  return <div className={`container ${className}`.trim()}>{children}</div>;
}
Container.propTypes = { children: PropTypes.node, className: PropTypes.string };
