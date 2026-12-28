import PropTypes from 'prop-types';
import Card from './Card';

export default function TestimonialCard({ authorName, authorRole, avatar, text, date }) {
  return (
    <Card as="figure" className="testimonial">
      <blockquote>«{text}»</blockquote>
      <figcaption>
        <img src={avatar} alt="" width="40" height="40" />
        <span>
          <strong>{authorName}</strong>
          <small>{authorRole} · {date}</small>
        </span>
      </figcaption>
    </Card>
  );
}
TestimonialCard.propTypes = {
  authorName: PropTypes.string.isRequired,
  authorRole: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
};
