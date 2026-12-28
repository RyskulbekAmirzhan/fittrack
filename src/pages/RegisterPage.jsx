import { Link, useNavigate } from 'react-router-dom';
import Container from '../components/common/Container';
import RegisterForm from '../components/forms/RegisterForm';
import usePageTitle from '../hooks/usePageTitle';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  usePageTitle('Регистрация');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await register(data);
    // justRegistered: профиль покажет сообщение об успешной регистрации
    navigate('/profile', { replace: true, state: { justRegistered: true } });
  };

  return (
    <Container className="narrow">
      <h1>Регистрация</h1>
      <RegisterForm onSubmit={handleSubmit} />
      <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
    </Container>
  );
}
