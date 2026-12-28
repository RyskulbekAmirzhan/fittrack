import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

export default function UserMenu() {
  const { user, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  if (isLoading) return <span className="user-menu__loading">...</span>;

  if (!user) {
    return (
      <div className="user-menu">
        <Link to="/login" className="btn btn--ghost btn--sm">Войти</Link>
        <Link to="/register" className="btn btn--primary btn--sm">Регистрация</Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="user-menu">
      <Link to="/profile" className="user-menu__profile">
        <img src={user.avatarUrl} alt="" width="32" height="32" />
        <span>{user.name}</span>
      </Link>
      <Button variant="ghost" size="sm" onClick={handleLogout}>Выйти</Button>
    </div>
  );
}
