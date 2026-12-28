import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ProtectedRoute from './ProtectedRoute';
import HomePage from '../pages/HomePage';
import NotFoundPage from '../pages/NotFoundPage';

// Ленивая загрузка: код страницы скачивается, только когда пользователь её открывает.
// Главная и 404 остаются в основном файле. Пока файл качается, Layout показывает Loader (Suspense)
const FoodsPage = lazy(() => import('../pages/FoodsPage'));
const FoodDetailsPage = lazy(() => import('../pages/FoodDetailsPage'));
const FavoritesPage = lazy(() => import('../pages/FavoritesPage'));
const DiaryPage = lazy(() => import('../pages/DiaryPage'));
const WorkoutsPage = lazy(() => import('../pages/WorkoutsPage'));
const WorkoutDetailsPage = lazy(() => import('../pages/WorkoutDetailsPage'));
const PlannerPage = lazy(() => import('../pages/PlannerPage'));
const ProgressPage = lazy(() => import('../pages/ProgressPage'));
const ProfileLayout = lazy(() => import('../pages/profile/ProfileLayout'));
const ProfileOverview = lazy(() => import('../pages/profile/ProfileOverview'));
const ProfileHistory = lazy(() => import('../pages/profile/ProfileHistory'));
const ProfileGoals = lazy(() => import('../pages/profile/ProfileGoals'));
const ProfileSettings = lazy(() => import('../pages/profile/ProfileSettings'));
const LoginPage = lazy(() => import('../pages/LoginPage'));
const RegisterPage = lazy(() => import('../pages/RegisterPage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const CommunityPage = lazy(() => import('../pages/CommunityPage'));
const CommunityUserPage = lazy(() => import('../pages/CommunityUserPage'));

// Роутер вынесен из App, чтобы в тестах его можно было обернуть в MemoryRouter
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Публичные страницы */}
        <Route index element={<HomePage />} />
        <Route path="foods" element={<FoodsPage />} />
        <Route path="foods/:id" element={<FoodDetailsPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="diary" element={<DiaryPage />} />
        <Route path="workouts" element={<WorkoutsPage />} />
        <Route path="workouts/:id" element={<WorkoutDetailsPage />} />
        <Route path="community" element={<CommunityPage />} />
        <Route path="community/:id" element={<CommunityUserPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />

        {/* Страницы только для вошедших пользователей */}
        <Route element={<ProtectedRoute />}>
          <Route path="planner" element={<PlannerPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="profile" element={<ProfileLayout />}>
            <Route index element={<ProfileOverview />} />
            <Route path="history" element={<ProfileHistory />} />
            <Route path="goals" element={<ProfileGoals />} />
            <Route path="settings" element={<ProfileSettings />} />
          </Route>
        </Route>

        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
