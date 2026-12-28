import PropTypes from 'prop-types';

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <nav className="pagination" aria-label="Страницы">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)}>← Назад</button>
      {pages.map((p) => (
        <button key={p} type="button" className={p === page ? 'is-active' : ''} aria-current={p === page ? 'page' : undefined} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}
      <button type="button" disabled={page === totalPages} onClick={() => onChange(page + 1)}>Вперёд →</button>
    </nav>
  );
}
Pagination.propTypes = { page: PropTypes.number.isRequired, totalPages: PropTypes.number.isRequired, onChange: PropTypes.func.isRequired };
