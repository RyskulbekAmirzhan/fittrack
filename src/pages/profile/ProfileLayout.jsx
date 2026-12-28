import { NavLink, Outlet } from 'react-router-dom';
import Container from '../../components/common/Container';
import usePageTitle from '../../hooks/usePageTitle';
import { useAuth } from '../../context/AuthContext';

// Вложенные маршруты: /profile, /profile/history, /profile/goals, /profile/settings.
// Меню профиля общее, а содержимое подставляется в <Outlet />
export default function ProfileLayout() {
  usePageTitle('Профиль');
  const { user } = useAuth();
  return (
    <Container>
      <div className="profile">
        <aside className="profile__side">
          <img src={user.avatarUrl} alt="" width="80" height="80" />
          <h2>{user.name}</h2>
          <nav aria-label="Разделы профиля">
            <NavLink to="/profile" end>Обзор</NavLink>
            <NavLink to="/profile/history">История</NavLink>
            <NavLink to="/profile/goals">Цели</NavLink>
            <NavLink to="/profile/settings">Настройки</NavLink>
          </nav>
        </aside>
        <section className="profile__content"><Outlet /></section>
      </div>
    </Container>
  );
}
