import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import PropTypes from 'prop-types';
import { diaryActions, diaryReducer } from './diaryReducer';
import { loadArray, saveJSON } from '../services/storage';
import { calcTotals, toDiaryMeal } from '../utils/meals';

const DiaryContext = createContext(null);
const KEY = 'fittrack_diary';

export function DiaryProvider({ children }) {
  // Третий аргумент useReducer — ленивая инициализация: читаем localStorage один раз
  const [entries, dispatch] = useReducer(diaryReducer, KEY, loadArray);

  useEffect(() => {
    saveJSON(KEY, entries);
  }, [entries]);

  // useCallback: ссылка на addMeal не меняется, поэтому memo(MealCard) не перерисовывает все карточки
  // каталога, когда в дневник добавили одно блюдо
  const addMeal = useCallback(
    (meal, quantity = 1) => dispatch({ type: diaryActions.ADD, meal: toDiaryMeal(meal), quantity }),
    []
  );

  const value = useMemo(
    () => ({
      entries,
      totals: calcTotals(entries),
      portions: entries.reduce((sum, e) => sum + e.quantity, 0),
      addMeal,
      removeMeal: (id) => dispatch({ type: diaryActions.REMOVE, id }),
      setQuantity: (id, quantity) => dispatch({ type: diaryActions.SET_QUANTITY, id, quantity }),
      clearDiary: () => dispatch({ type: diaryActions.CLEAR }),
    }),
    [entries, addMeal]
  );
  return <DiaryContext.Provider value={value}>{children}</DiaryContext.Provider>;
}
DiaryProvider.propTypes = { children: PropTypes.node };

export function useDiary() {
  const ctx = useContext(DiaryContext);
  if (!ctx) throw new Error('useDiary нужно вызывать внутри DiaryProvider');
  return ctx;
}
