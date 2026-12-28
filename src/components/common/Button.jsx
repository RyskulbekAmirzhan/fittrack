import PropTypes from 'prop-types';

// variant: primary | secondary | danger | ghost. По умолчанию type="button", чтобы кнопка случайно не отправляла форму
export default function Button({ children, variant = 'primary', size = 'md', type = 'button', className = '', ...rest }) {
  return (
    <button type={type} className={`btn btn--${variant} btn--${size} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger', 'ghost']),
  size: PropTypes.oneOf(['sm', 'md']),
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  className: PropTypes.string,
};
