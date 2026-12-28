import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { MEALS, mockFetch, renderApp } from './helpers';

describe('Каталог блюд и дневник питания', () => {
  it('показывает загрузку, а затем карточки блюд', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods');
    expect(await screen.findByText('Загружаем блюда...')).toBeInTheDocument();
    expect(await screen.findByText('Овсянка с ягодами')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('ошибка сервера: сообщение и кнопка «Повторить»', async () => {
    mockFetch({ '/api/meals.json': { status: 500 } });
    renderApp('/foods');
    expect(await screen.findByRole('alert')).toHaveTextContent('500');
    expect(screen.getByRole('button', { name: 'Повторить' })).toBeInTheDocument();
  });

  it('фильтр по категории', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods');
    await screen.findByText('Овсянка с ягодами');
    await userEvent.click(screen.getByRole('button', { name: 'Обед' }));
    expect(screen.queryByText('Овсянка с ягодами')).not.toBeInTheDocument();
    expect(screen.getByText('Гречка с курицей')).toBeInTheDocument();
  });

  it('категория берётся из адресной строки', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods?category=Завтрак');
    await screen.findByText('Овсянка с ягодами');
    expect(screen.queryByText('Гречка с курицей')).not.toBeInTheDocument();
  });

  it('поиск с debounce', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods');
    await screen.findByText('Овсянка с ягодами');
    await userEvent.type(screen.getByRole('searchbox', { name: 'Поиск блюда' }), 'гречка');
    await waitFor(() => expect(screen.queryByText('Овсянка с ягодами')).not.toBeInTheDocument(), { timeout: 2000 });
    expect(screen.getByText('Гречка с курицей')).toBeInTheDocument();
  });

  it('пустой результат поиска', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods?q=zzzz');
    expect(await screen.findByText('Ничего не найдено')).toBeInTheDocument();
  });

  it('добавление в дневник: счётчик в шапке, уведомление, страница дневника с итогами', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods');
    await screen.findByText('Овсянка с ягодами');
    const card = screen.getByText('Овсянка с ягодами').closest('article');
    await userEvent.click(within(card).getByRole('button', { name: 'В дневник' }));
    await userEvent.click(within(card).getByRole('button', { name: 'В дневник' }));

    expect(screen.getByRole('link', { name: /порций: 2/ })).toBeInTheDocument();
    expect(screen.getByText('«Овсянка с ягодами» добавлено в дневник')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('link', { name: /порций: 2/ }));
    expect(await screen.findByText('640 ккал')).toBeInTheDocument(); // 320 × 2 порции
    expect(screen.getByRole('progressbar', { name: /Калории/ })).toBeInTheDocument();
  });

  it('дневник: изменение порций и удаление записи', async () => {
    localStorage.setItem('fittrack_diary', JSON.stringify([{ meal: MEALS[0], quantity: 1 }]));
    renderApp('/diary');
    await userEvent.click(await screen.findByRole('button', { name: 'Больше' }));
    expect(screen.getByText('640 ккал')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Удалить Овсянка/ }));
    expect(screen.getByText('Дневник пуст')).toBeInTheDocument();
  });

  it('пустой дневник ведёт в каталог', async () => {
    renderApp('/diary');
    expect(await screen.findByRole('link', { name: 'В каталог' })).toHaveAttribute('href', '/foods');
  });

  it('избранное сохраняется в localStorage', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods');
    await screen.findByText('Овсянка с ягодами');
    await userEvent.click(screen.getByRole('button', { name: 'Добавить «Овсянка с ягодами» в избранное' }));
    expect(JSON.parse(localStorage.getItem('fittrack_favorites'))).toEqual([1]);
  });

  it('избранное: блюдо появляется на странице и исчезает после повторного клика', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods');
    await userEvent.click(await screen.findByRole('button', { name: 'Добавить «Гречка с курицей» в избранное' }));
    await userEvent.click(screen.getByRole('link', { name: 'Избранное' }));
    await screen.findByRole('heading', { name: 'Избранное' });

    const remove = await screen.findByRole('button', { name: 'Убрать «Гречка с курицей» из избранного' });
    expect(screen.getAllByRole('article')).toHaveLength(1);
    await userEvent.click(remove);
    expect(screen.getByRole('heading', { name: 'Пока ничего нет' })).toBeInTheDocument();
  });

  it('ссылка «Блюда» в меню сбрасывает и фильтр, и текст в поле поиска', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods?q=гречка');
    expect(await screen.findAllByRole('article')).toHaveLength(1);
    await userEvent.click(screen.getByRole('link', { name: 'Блюда' }));
    expect(await screen.findAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('searchbox')).toHaveValue('');
  });

  it('сортировка по калориям меняет порядок карточек', async () => {
    mockFetch({ '/api/meals.json': MEALS });
    renderApp('/foods');
    await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Сортировка' }), 'calories-asc');
    const names = (await screen.findAllByRole('article')).map((card) => within(card).getByRole('heading').textContent);
    expect(names).toEqual(['Овощной салат', 'Овсянка с ягодами', 'Гречка с курицей']);
  });

  it('очистка дневника требует подтверждения', async () => {
    localStorage.setItem('fittrack_diary', JSON.stringify([{ meal: MEALS[0], quantity: 1 }]));
    renderApp('/diary');
    await userEvent.click(await screen.findByRole('button', { name: 'Очистить дневник' }));
    await userEvent.click(screen.getByRole('button', { name: 'Отмена' }));
    expect(screen.getByText('Овсянка с ягодами')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Очистить дневник' }));
    await userEvent.click(screen.getByRole('button', { name: 'Очистить' }));
    expect(screen.getByText('Дневник пуст')).toBeInTheDocument();
  });
});
