import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { DiaryProvider } from './context/DiaryContext';
import { FavoritesProvider } from './context/FavoritesContext';
import AppRoutes from './routes/AppRoutes';

// Все провайдеры собраны в одном месте. Порядок важен только если один провайдер использует другой
export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <FavoritesProvider>
          <DiaryProvider>
            <AppRoutes />
          </DiaryProvider>
        </FavoritesProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
