import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MEALS, mockFetch, renderApp, TEST_USER } from './helpers';

const heading = (name) => screen.findByRole('heading', { name });

describe('Маршрутизация', () => {
  it('главная страница', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/');
    expect(await heading('Считай КБЖУ. Тренируйся. Расти.')).toBeInTheDocument();
  });

  it('после перехода фокус стоит на содержимом страницы', async () => {
    renderApp('/workouts');
    await heading('Тренировки');
    await userEvent.click(screen.getByRole('link', { name: 'О проекте' }));
    await heading('О проекте FitTrack');
    expect(screen.getByRole('main')).toHaveFocus();
  });

  it('несуществующий адрес показывает 404', async () => {
    renderApp('/нет-такой-страницы');
    expect(await heading('404: страница не найдена')).toBeInTheDocument();
  });

  it('/foods/:id берёт блюдо по параметру', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods/2');
    expect(await heading('Гречка с курицей')).toBeInTheDocument();
  });

  it('/foods/:id с неизвестным id: «Блюдо не найдено»', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods/999');
    expect(await heading('Блюдо не найдено')).toBeInTheDocument();
  });

  it('/workouts/:id и несуществующая тренировка', async () => {
    renderApp('/workouts/1');
    expect(await heading('Силовая: всё тело')).toBeInTheDocument();
  });

  it('навигация по ссылкам меню без перезагрузки', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/');
    await heading('Считай КБЖУ. Тренируйся. Расти.');
    const nav = screen.getByRole('navigation', { name: 'Главное меню' });
    await userEvent.click(within(nav).getByRole('link', { name: 'Тренировки' }));
    expect(await heading('Тренировки')).toBeInTheDocument();
  });

  it('активная ссылка меню подсвечивается классом active', async () => {
    renderApp('/workouts');
    await heading('Тренировки');
    const nav = screen.getByRole('navigation', { name: 'Главное меню' });
    expect(within(nav).getByRole('link', { name: 'Тренировки' })).toHaveClass('active');
    expect(within(nav).getByRole('link', { name: 'Главная' })).not.toHaveClass('active');
  });

  it('/home перенаправляет на главную', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/home');
    expect(await heading('Считай КБЖУ. Тренируйся. Расти.')).toBeInTheDocument();
  });
});

describe('Защищённые маршруты', () => {
  it.each(['/progress', '/planner', '/profile', '/profile/goals'])('гость на %s отправляется на страницу входа', async (path) => {
    renderApp(path);
    expect(await heading('Вход')).toBeInTheDocument();
  });

  it('вошедший пользователь видит защищённую страницу', async () => {
    renderApp('/progress', { user: TEST_USER });
    expect(await heading('Дневник прогресса')).toBeInTheDocument();
  });

  it('вложенные маршруты профиля работают внутри общего ProfileLayout', async () => {
    renderApp('/profile', { user: TEST_USER });
    expect(await heading('Обзор')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('link', { name: 'Цели' }));
    expect(await heading('Цели на день')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Разделы профиля' })).toBeInTheDocument();
  });

  it('после входа пользователь возвращается на страницу, куда шёл', async () => {
    renderApp('/progress');
    await heading('Вход');
    await userEvent.type(screen.getByLabelText('Email'), 'demo@fittrack.kz');
    await userEvent.type(screen.getByLabelText('Пароль'), '123456');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await heading('Дневник прогресса')).toBeInTheDocument();
  });

  it('неверный пароль: остаёмся на странице входа с ошибкой', async () => {
    renderApp('/login');
    await userEvent.type(await screen.findByLabelText('Email'), 'demo@fittrack.kz');
    await userEvent.type(screen.getByLabelText('Пароль'), 'wrong1');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('Неверный email или пароль')).toBeInTheDocument();
  });

  it('вошедший пользователь со страницы входа попадает на главную', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/login', { user: TEST_USER });
    expect(await heading('Считай КБЖУ. Тренируйся. Расти.')).toBeInTheDocument();
  });

  it('выход из аккаунта', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/', { user: TEST_USER });
    await userEvent.click(await screen.findByRole('button', { name: 'Выйти' }));
    expect(await screen.findByRole('link', { name: 'Войти' })).toBeInTheDocument();
    expect(localStorage.getItem('fittrack_user')).toBeNull();
  });

  it('регистрация создаёт аккаунт и открывает профиль', async () => {
    renderApp('/register');
    await userEvent.type(await screen.findByLabelText('Имя'), 'Анна');
    await userEvent.type(screen.getByLabelText('Email'), 'anna@x.io');
    await userEvent.type(screen.getByLabelText('Пароль'), '123456');
    await userEvent.type(screen.getByLabelText('Возраст'), '25');
    await userEvent.selectOptions(screen.getByLabelText('Страна'), 'Казахстан');
    await userEvent.click(screen.getByLabelText('Женский'));
    await userEvent.click(screen.getByLabelText('Кардио и бег'));
    await userEvent.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));
    expect(await heading('Обзор')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Аккаунт создан');
    await waitFor(() => expect(screen.getByText('anna@x.io')).toBeInTheDocument());
  });
});
