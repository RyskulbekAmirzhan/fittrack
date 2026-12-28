import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import LoginForm from '../components/forms/LoginForm';
import RegisterForm from '../components/forms/RegisterForm';

describe('LoginForm', () => {
  it('отправка пустой формы: ошибки под полями, onSubmit не вызван, кнопка отключена', async () => {
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} />);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(screen.getAllByRole('alert')).toHaveLength(2);
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeDisabled();
  });

  it('кнопка «Очистить» стирает поля и ошибки', async () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    await userEvent.type(screen.getByLabelText('Email'), 'abc{Enter}');
    await userEvent.click(screen.getByRole('button', { name: 'Очистить' }));
    expect(screen.getByLabelText('Email')).toHaveValue('');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Войти' })).toBeEnabled();
  });

  it('ошибка появляется, когда пользователь ушёл из пустого поля', async () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    await userEvent.click(screen.getByLabelText('Email'));
    await userEvent.tab();
    expect(screen.getByRole('alert')).toHaveTextContent('Введите email');
  });

  it('Enter в неверной форме не вызывает onSubmit', async () => {
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText('Email'), 'abc{Enter}');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('некорректный email', async () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    await userEvent.type(screen.getByLabelText('Email'), 'abc');
    await userEvent.type(screen.getByLabelText('Пароль'), '123456');
    expect(screen.getByText('Введите корректный email')).toBeInTheDocument();
  });

  it('ошибка исчезает, когда поле исправлено', async () => {
    render(<LoginForm onSubmit={vi.fn()} />);
    await userEvent.click(screen.getByLabelText('Email'));
    await userEvent.tab();
    expect(screen.getByText('Введите email')).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.co');
    expect(screen.queryByText('Введите email')).not.toBeInTheDocument();
  });

  it('валидная форма вызывает onSubmit с данными и флагом «Запомнить меня»', async () => {
    const onSubmit = vi.fn().mockResolvedValue();
    render(<LoginForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.co');
    await userEvent.type(screen.getByLabelText('Пароль'), '123456');
    await userEvent.click(screen.getByLabelText('Запомнить меня'));
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(onSubmit).toHaveBeenCalledWith({ email: 'a@b.co', password: '123456' }, true);
  });

  it('ошибка сервера показывается над кнопкой', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('Неверный email или пароль'));
    render(<LoginForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText('Email'), 'a@b.co');
    await userEvent.type(screen.getByLabelText('Пароль'), '123456');
    await userEvent.click(screen.getByRole('button', { name: 'Войти' }));
    expect(await screen.findByText('Неверный email или пароль')).toBeInTheDocument();
  });
});

describe('RegisterForm', () => {
  it('отправка пустой формы показывает ошибки у всех обязательных полей', async () => {
    const onSubmit = vi.fn();
    render(<RegisterForm onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));
    expect(screen.getByText('Введите email')).toBeInTheDocument();
    expect(screen.getAllByRole('alert').length).toBeGreaterThanOrEqual(5);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('возраст младше 18 не проходит', async () => {
    render(<RegisterForm onSubmit={vi.fn()} />);
    await userEvent.type(screen.getByLabelText('Возраст'), '17');
    await userEvent.tab();
    expect(screen.getByText('Возраст должен быть не меньше 18')).toBeInTheDocument();
  });

  it('заполненная форма отправляется, возраст приходит числом', async () => {
    const onSubmit = vi.fn().mockResolvedValue();
    render(<RegisterForm onSubmit={onSubmit} />);
    await userEvent.type(screen.getByLabelText('Имя'), 'Анна');
    await userEvent.type(screen.getByLabelText('Email'), 'anna@x.io');
    await userEvent.type(screen.getByLabelText('Пароль'), '123456');
    await userEvent.type(screen.getByLabelText('Возраст'), '25');
    await userEvent.selectOptions(screen.getByLabelText('Страна'), 'Казахстан');
    await userEvent.click(screen.getByLabelText('Женский'));
    await userEvent.click(screen.getByLabelText('Кардио и бег'));
    await userEvent.click(screen.getByRole('button', { name: 'Зарегистрироваться' }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toMatchObject({ name: 'Анна', email: 'anna@x.io', age: 25, country: 'Казахстан', gender: 'female', skills: ['Кардио и бег'] });
  });
});
