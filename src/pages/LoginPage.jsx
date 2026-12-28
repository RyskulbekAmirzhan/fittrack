import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Container from '../components/common/Container';
import LoginForm from '../components/forms/LoginForm';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  usePageTitle('Вход');
  const { login, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // ProtectedRoute положил в state страницу, куда шёл пользователь. Иначе идём на главную
  const from = location.state?.from?.pathname ?? '/';

  if (!isLoading && isAuthenticated) return <Navigate to={from} replace />;

  const handleSubmit = async (credentials, remember) => {
    await login(credentials, remember);
    navigate(from, { replace: true });
  };

  return (
    <Container className="narrow">
      <h1>Вход</h1>
      <p className="muted">Демо: demo@fittrack.kz / 123456</p>
      <LoginForm onSubmit={handleSubmit} />
      <p>Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
    </Container>
  );
}
