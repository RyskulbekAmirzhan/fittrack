import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="FitTrack, на главную">
      <span className="logo__mark" aria-hidden="true">💪</span>
      <span className="logo__text">FitTrack</span>
    </Link>
  );
}
