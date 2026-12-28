import PropTypes from 'prop-types';

// level=1 для заголовка страницы, level=2 для подразделов внутри страницы
export default function SectionHeader({ title, subtitle, level = 1 }) {
  const Heading = `h${level}`;
  return (
    <header className="section-header">
      <Heading>{title}</Heading>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
SectionHeader.propTypes = { title: PropTypes.string.isRequired, subtitle: PropTypes.string, level: PropTypes.oneOf([1, 2]) };
