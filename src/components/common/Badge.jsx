import PropTypes from 'prop-types';

export default function Badge({ children, tone = 'green' }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
Badge.propTypes = { children: PropTypes.node.isRequired, tone: PropTypes.oneOf(['green', 'orange', 'gray', 'red']) };
