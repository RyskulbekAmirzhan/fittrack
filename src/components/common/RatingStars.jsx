import PropTypes from 'prop-types';

export default function RatingStars({ rating, reviewsCount }) {
  const full = Math.round(rating);
  return (
    <span className="stars" role="img" aria-label={`Рейтинг ${rating} из 5`}>
      <span aria-hidden="true">{'★'.repeat(full)}{'☆'.repeat(5 - full)}</span>
      <span className="stars__num">{rating.toFixed(1)}</span>
      {reviewsCount !== undefined && <span className="stars__count">({reviewsCount})</span>}
    </span>
  );
}
RatingStars.propTypes = { rating: PropTypes.number.isRequired, reviewsCount: PropTypes.number };
