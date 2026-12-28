import { useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export default function ProfileSettings() {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <h1>Настройки</h1>
      <p>Тема оформления: <strong>{theme === 'dark' ? 'тёмная' : 'светлая'}</strong></p>
      <div className="row">
        <Button variant="secondary" onClick={toggleTheme}>Переключить тему</Button>
        <Button variant="danger" onClick={() => { logout(); navigate('/'); }}>Выйти из аккаунта</Button>
      </div>
    </>
  );
}
