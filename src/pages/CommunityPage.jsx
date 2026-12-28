import { useMemo, useState } from 'react';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import EmptyState from '../components/common/EmptyState';
import SearchInput from '../components/common/SearchInput';
import UserList from '../components/community/UserList';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { endpoints } from '../services/api';

export default function CommunityPage() {
  usePageTitle('Сообщество');
  const { data: users, loading, error, refetch } = useFetch(endpoints.users);
  const [query, setQuery] = useState('');
  const visible = useMemo(
    () => (users ? users.filter((u) => u.name.toLowerCase().includes(query.trim().toLowerCase())) : []),
    [users, query]
  );

  return (
    <Container>
      <SectionHeader title="Сообщество" subtitle="Участники загружаются с публичного API" />
      <SearchInput value={query} onChange={setQuery} placeholder="Поиск участника" />
      {loading && <Loader text="Загружаем участников..." />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {users && (visible.length ? <UserList users={visible} /> : <EmptyState icon="🔍" title="Никого не нашли" />)}
    </Container>
  );
}
