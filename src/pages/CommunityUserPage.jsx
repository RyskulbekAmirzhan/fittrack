import { Link, useParams } from 'react-router-dom';
import Container from '../components/common/Container';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { endpoints } from '../services/api';
import { avatarUrl } from '../utils/helpers';

export default function CommunityUserPage() {
  const { id } = useParams();
  const user = useFetch(endpoints.user(id));
  usePageTitle(user.data ? user.data.name : 'Участник');

  return (
    <Container>
      <Link to="/community" className="back">← Сообщество</Link>
      {user.loading && <Loader />}
      {user.error && <ErrorMessage message={user.error} onRetry={user.refetch} />}
      {user.data && (
        <header className="user-head">
          <img src={avatarUrl(user.data.name)} alt="" width="72" height="72" />
          <div>
            <h1>{user.data.name}</h1>
            <p>{user.data.email} · {user.data.phone}</p>
            <p>{user.data.address?.city}, {user.data.company?.name}</p>
          </div>
        </header>
      )}
    </Container>
  );
}
