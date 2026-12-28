import { createRef, useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Select from '../components/common/Select';
import OptionGroup from '../components/common/OptionGroup';
import QuantitySelector from '../components/common/QuantitySelector';
import StatCard from '../components/common/StatCard';
import Modal from '../components/common/Modal';
import CoverImage from '../components/common/CoverImage';
import Pagination from '../components/common/Pagination';
import MealCard from '../components/product/MealCard';
import DailyStats from '../components/cart/DailyStats';
import { MEALS } from './helpers';

describe('Button', () => {
  it('рисует текст и вызывает onClick', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Нажми</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Нажми' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
  it('по умолчанию type="button" и не отправляет форму', () => {
    render(<Button>Ок</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
  it('disabled блокирует клик', async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Ок</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('Input', () => {
  it('неуправляемый: начальное значение и onChange(value, event)', async () => {
    const onChange = vi.fn();
    render(<Input label="Имя" defaultValue="Аня" onChange={onChange} />);
    const input = screen.getByLabelText('Имя');
    expect(input).toHaveValue('Аня');
    await userEvent.type(input, 'Я');
    expect(onChange).toHaveBeenCalledWith('АняЯ', expect.anything());
  });
  it('управляемый: значение хранит родитель', async () => {
    function Wrapper() {
      const [v, setV] = useState('');
      return <><Input label="Вес" value={v} onChange={setV} /><output>{v}</output></>;
    }
    render(<Wrapper />);
    await userEvent.type(screen.getByLabelText('Вес'), '72');
    expect(screen.getByRole('status')).toHaveTextContent('72');
  });
  it('показывает ошибку с role=alert и aria-invalid', () => {
    render(<Input label="Email" value="" onChange={() => {}} error="Введите email" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Введите email');
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });
  it('forwardRef отдаёт DOM-элемент input', () => {
    const ref = createRef();
    render(<Input ref={ref} label="Поле" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    ref.current.focus();
    expect(screen.getByLabelText('Поле')).toHaveFocus();
  });
  it('пароль можно показать и скрыть', async () => {
    render(<Input label="Пароль" type="password" defaultValue="secret" />);
    expect(screen.getByLabelText('Пароль')).toHaveAttribute('type', 'password');
    await userEvent.click(screen.getByRole('button', { name: 'Показать' }));
    expect(screen.getByLabelText('Пароль')).toHaveAttribute('type', 'text');
  });
});

describe('Select и OptionGroup', () => {
  it('Select вызывает onChange с выбранным значением', async () => {
    const onChange = vi.fn();
    render(<Select label="Страна" placeholder="Выберите" options={[{ value: 'kz', label: 'Казахстан' }]} value="" onChange={onChange} />);
    await userEvent.selectOptions(screen.getByLabelText('Страна'), 'kz');
    expect(onChange).toHaveBeenCalledWith('kz', expect.anything());
  });
  it('OptionGroup (радио) выбирает один вариант', async () => {
    const onChange = vi.fn();
    render(<OptionGroup legend="Пол" name="g" options={[{ value: 'm', label: 'Мужской' }, { value: 'f', label: 'Женский' }]} value="" onChange={onChange} />);
    await userEvent.click(screen.getByLabelText('Женский'));
    expect(onChange).toHaveBeenCalledWith('f');
  });
  it('OptionGroup (чекбоксы) добавляет и убирает значения', async () => {
    const onChange = vi.fn();
    render(<OptionGroup legend="Навыки" name="s" multiple options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value={['a']} onChange={onChange} />);
    await userEvent.click(screen.getByLabelText('B'));
    expect(onChange).toHaveBeenLastCalledWith(['a', 'b']);
    await userEvent.click(screen.getByLabelText('A'));
    expect(onChange).toHaveBeenLastCalledWith([]);
  });
});

describe('QuantitySelector, StatCard, DailyStats', () => {
  it('меняет количество и блокирует минимум', async () => {
    const onChange = vi.fn();
    const { rerender } = render(<QuantitySelector value={2} onChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Больше' }));
    expect(onChange).toHaveBeenCalledWith(3);
    rerender(<QuantitySelector value={1} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Меньше' })).toBeDisabled();
  });
  it('StatCard показывает процент выполнения нормы', () => {
    render(<StatCard label="Белки" value={60} goal={120} unit="г" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '50');
  });
  it('StatCard не выходит за 100%', () => {
    render(<StatCard label="Калории" value={5000} goal={2000} unit="ккал" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });
  it('DailyStats использует переданные цели', () => {
    render(<DailyStats totals={{ calories: 900, protein: 0, fat: 0, carbs: 0 }} goals={{ calories: 1800, protein: 100, fat: 50, carbs: 200 }} />);
    expect(screen.getByRole('progressbar', { name: /Калории/ })).toHaveAttribute('aria-valuenow', '50');
  });
});

describe('Modal, CoverImage, Pagination', () => {
  it('Modal закрывается по Esc и по кнопке', async () => {
    const onClose = vi.fn();
    render(<Modal title="Окно" onClose={onClose}>текст</Modal>);
    // Браузер превращает Esc в событие cancel у <dialog>, jsdom этого не делает
    fireEvent(screen.getByRole('dialog', { name: 'Окно' }), new Event('cancel', { cancelable: true }));
    expect(onClose).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole('button', { name: 'Закрыть' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
  it('CoverImage при ошибке загрузки показывает запасной вариант', () => {
    const { container } = render(<CoverImage src="/нет.jpg" alt="Борщ" emoji="🍲" />);
    fireEvent.error(container.querySelector('img'));
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByRole('img', { name: 'Борщ' })).toHaveTextContent('🍲');
  });
  it('Pagination переключает страницы и блокирует края', async () => {
    const onChange = vi.fn();
    render(<Pagination page={1} totalPages={3} onChange={onChange} />);
    expect(screen.getByRole('button', { name: '← Назад' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: '3' }));
    expect(onChange).toHaveBeenCalledWith(3);
  });
  it('Pagination скрыта, если страница одна', () => {
    const { container } = render(<Pagination page={1} totalPages={1} onChange={() => {}} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe('MealCard', () => {
  const renderCard = (props) =>
    render(<MemoryRouter><MealCard meal={MEALS[0]} isFavorite={false} onAdd={() => {}} onToggleFavorite={() => {}} {...props} /></MemoryRouter>);

  it('показывает название, КБЖУ и ссылку на страницу блюда', () => {
    renderCard();
    expect(screen.getByRole('link', { name: 'Овсянка с ягодами' })).toHaveAttribute('href', '/foods/1');
    expect(screen.getByText(/Б 11 · Ж 6 · У 54/)).toBeInTheDocument();
  });
  it('кнопка «В дневник» передаёт блюдо в onAdd', async () => {
    const onAdd = vi.fn();
    renderCard({ onAdd });
    await userEvent.click(screen.getByRole('button', { name: 'В дневник' }));
    expect(onAdd).toHaveBeenCalledWith(MEALS[0]);
  });
  it('кнопка избранного вызывает onToggleFavorite с id', async () => {
    const onToggleFavorite = vi.fn();
    renderCard({ onToggleFavorite });
    await userEvent.click(screen.getByRole('button', { name: /в избранное/ }));
    expect(onToggleFavorite).toHaveBeenCalledWith(1);
  });
});
