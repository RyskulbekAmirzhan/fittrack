import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProfileOverview() {
  const { user } = useAuth();
  const { state } = useLocation();
  return (
    <>
      {state?.justRegistered && (
        <p className="success" role="status">Аккаунт создан. Добро пожаловать, {user.name}!</p>
      )}
      <h1>Обзор</h1>
      <dl className="info">
        <dt>Email</dt><dd>{user.email}</dd>
        <dt>Возраст</dt><dd>{user.age}</dd>
        <dt>Страна</dt><dd>{user.country}</dd>
        <dt>Интересы</dt><dd>{user.skills?.join(', ') || '—'}</dd>
        <dt>О себе</dt><dd>{user.about || '—'}</dd>
      </dl>
    </>
  );
}
