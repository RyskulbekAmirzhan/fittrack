import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import Card from '../common/Card';
import { avatarUrl } from '../../utils/helpers';

export default function UserCard({ user }) {
  return (
    <Card as="article" className="user-card">
      <img src={avatarUrl(user.name)} alt="" width="56" height="56" />
      <div>
        <h2 className="user-card__name"><Link to={`/community/${user.id}`}>{user.name}</Link></h2>
        <p>{user.email}</p>
        <small>{user.company?.name} · {user.address?.city}</small>
      </div>
    </Card>
  );
}
UserCard.propTypes = {
  user: PropTypes.shape({ id: PropTypes.number.isRequired, name: PropTypes.string.isRequired, email: PropTypes.string.isRequired, company: PropTypes.object, address: PropTypes.object }).isRequired,
};
