import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Container from '../components/common/Container';
import SectionHeader from '../components/common/SectionHeader';
import Loader from '../components/common/Loader';
import ErrorMessage from '../components/common/ErrorMessage';
import Pagination from '../components/common/Pagination';
import MealFilters from '../components/product/MealFilters';
import MealList from '../components/product/MealList';
import useFetch from '../hooks/useFetch';
import useDebounce from '../hooks/useDebounce';
import usePageTitle from '../hooks/usePageTitle';
import { endpoints } from '../services/api';
import { filterMeals, paginate, sortMeals } from '../utils/meals';
import { PAGE_SIZE } from '../data/constants';
import { useDiary } from '../context/DiaryContext';
import { useFavorites } from '../context/FavoritesContext';

export default function FoodsPage() {
  usePageTitle('Блюда');
  const { data: meals, loading, error, refetch } = useFetch(endpoints.meals);
  const { addMeal } = useDiary();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [notice, setNotice] = useState('');

  // Фильтры живут в адресной строке: ссылку /foods?category=Обед&q=рис можно отправить другу
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const category = params.get('category') ?? 'Все';
  const sort = params.get('sort') ?? 'default';
  const page = Number(params.get('page')) || 1;

  const updateParams = useCallback(
    (changes) =>
      setParams((prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(changes).forEach(([key, value]) => {
          const isDefault = value === '' || value === 'Все' || value === 'default' || (key === 'page' && value === 1);
          if (isDefault) next.delete(key);
          else next.set(key, String(value));
        });
        return next;
      }),
    [setParams]
  );

  // Поиск: пока пользователь печатает, меняется только text; в адрес значение попадает через 400 мс после паузы
  const [text, setText] = useState(query);
  const debouncedText = useDebounce(text, 400);
  useEffect(() => {
    if (debouncedText !== query) updateParams({ q: debouncedText, page: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText]);

  // Адрес изменился без ввода (кнопка «Назад» или ссылка «Блюда» в меню): поле поиска показывает то же, что адрес
  const [lastQuery, setLastQuery] = useState(query);
  if (query !== lastQuery) {
    setLastQuery(query);
    setText(query);
  }

  // useMemo: фильтр и сортировка считаются заново, только если изменились блюда или параметры,
  // а не при каждой букве в поле поиска или новом сообщении
  const result = useMemo(() => {
    if (!meals) return null;
    const processed = sortMeals(filterMeals(meals, { query, category }), sort);
    return paginate(processed, page, PAGE_SIZE);
  }, [meals, query, category, sort, page]);

  // useCallback + memo(MealCard): при вводе в поиск карточки не перерисовываются зря
  const handleAdd = useCallback(
    (meal) => {
      addMeal(meal);
      setNotice(`«${meal.name}» добавлено в дневник`);
    },
    [addMeal]
  );

  return (
    <Container>
      <SectionHeader title="Каталог блюд" subtitle="Найди блюдо и добавь его в дневник питания" />
      <MealFilters
        query={text}
        category={category}
        sort={sort}
        onQueryChange={setText}
        onCategoryChange={(c) => updateParams({ category: c, page: 1 })}
        onSortChange={(s) => updateParams({ sort: s, page: 1 })}
      />
      <p className="notice" role="status" aria-live="polite">{notice}</p>

      {loading && <Loader text="Загружаем блюда..." />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {result && (
        <>
          <h2 className="visually-hidden">Список блюд</h2>
          <MealList meals={result.items} isFavorite={isFavorite} onAdd={handleAdd} onToggleFavorite={toggleFavorite} emptyText="Измените поиск или категорию." />
          <Pagination page={result.page} totalPages={result.totalPages} onChange={(p) => updateParams({ page: p })} />
        </>
      )}
    </Container>
  );
}
