import PropTypes from 'prop-types';
import UserCard from './UserCard';

export default function UserList({ users }) {
  return (
    <div className="grid grid--users">
      {users.map((u) => <UserCard key={u.id} user={u} />)}
    </div>
  );
}
UserList.propTypes = { users: PropTypes.arrayOf(PropTypes.object).isRequired };
