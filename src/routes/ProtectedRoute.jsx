import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/common/Loader';

// Защищённый маршрут. Используется как «обёртка» в роутах: <Route element={<ProtectedRoute />}> ... </Route>
// 1) пока проверяется сохранённая сессия, показываем Loader (иначе авторизованного бы «выкинуло» на /login)
// 2) нет пользователя: отправляем на /login и запоминаем, куда он шёл (state.from)
// 3) есть пользователь: рисуем вложенные страницы через <Outlet />
export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <Loader text="Проверяем вход..." />;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
