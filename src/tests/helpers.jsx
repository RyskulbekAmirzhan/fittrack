import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import { DiaryProvider } from '../context/DiaryContext';
import { FavoritesProvider } from '../context/FavoritesContext';
import AppRoutes from '../routes/AppRoutes';
import { SESSION_KEY } from '../services/auth';

export const MEALS = [
  { id: 1, name: 'Овсянка с ягодами', emoji: '🥣', category: 'Завтрак', grams: 250, calories: 320, protein: 11, fat: 6, carbs: 54, rating: 4.8, reviewsCount: 214, description: 'Каша.', imageUrl: '/images/meals/1.jpg' },
  { id: 2, name: 'Гречка с курицей', emoji: '🍗', category: 'Обед', grams: 350, calories: 480, protein: 42, fat: 10, carbs: 56, rating: 4.9, reviewsCount: 305, description: 'Обед.', imageUrl: '/images/meals/2.jpg' },
  { id: 3, name: 'Овощной салат', emoji: '🥗', category: 'Обед', grams: 250, calories: 150, protein: 5, fat: 9, carbs: 12, rating: 4.2, reviewsCount: 97, description: 'Салат.', imageUrl: '/images/meals/3.jpg' },
];

export const TEST_USER = {
  name: 'Ryskulbek Amirzhan', email: 'demo@fittrack.kz', age: 20, country: 'Казахстан',
  skills: ['Силовые тренировки'], about: '', role: 'Спортсмен', avatarUrl: 'x.svg',
};

// Подменяем fetch. routes: { 'часть адреса': данные }. Значение { status: 500 } означает ответ с ошибкой,
// значение Error означает сетевой сбой (нет интернета).
export function mockFetch(routes) {
  const fn = vi.fn(async (url) => {
    const key = Object.keys(routes).find((k) => String(url).includes(k));
    if (!key) return { ok: false, status: 404, json: async () => ({}) };
    const value = routes[key];
    if (value instanceof Error) throw value;
    if (value && typeof value === 'object' && 'status' in value && !Array.isArray(value)) {
      return { ok: false, status: value.status, json: async () => ({}) };
    }
    return { ok: true, status: 200, json: async () => value };
  });
  vi.stubGlobal('fetch', fn);
  return fn;
}

// Всё приложение (без BrowserRouter) начиная с нужного адреса. user: вошедший пользователь или null
export function renderApp(route = '/', { user = null } = {}) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <AuthProvider restoreDelay={0}>
          <FavoritesProvider>
            <DiaryProvider>
              <AppRoutes />
            </DiaryProvider>
          </FavoritesProvider>
        </AuthProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
}
