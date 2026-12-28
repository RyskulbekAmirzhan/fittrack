// Редьюсер дневника питания (аналог корзины). Чистая функция: легко тестировать без React.
// Запись дневника: { meal, quantity }, где quantity — число порций.

export const MAX_QUANTITY = 20;

export const diaryActions = {
  ADD: 'diary/add',
  REMOVE: 'diary/remove',
  SET_QUANTITY: 'diary/setQuantity',
  CLEAR: 'diary/clear',
};

export function diaryReducer(state, action) {
  switch (action.type) {
    case diaryActions.ADD: {
      const { meal, quantity = 1 } = action;
      const exists = state.some((e) => e.meal.id === meal.id);
      if (exists) {
        // Блюдо уже есть: увеличиваем порции, но не больше лимита
        return state.map((e) =>
          e.meal.id === meal.id ? { ...e, quantity: Math.min(MAX_QUANTITY, e.quantity + quantity) } : e
        );
      }
      return [...state, { meal, quantity: Math.min(MAX_QUANTITY, quantity) }];
    }
    case diaryActions.REMOVE:
      return state.filter((e) => e.meal.id !== action.id);
    case diaryActions.SET_QUANTITY: {
      // Ноль порций означает «убрать из дневника»
      if (action.quantity < 1) return state.filter((e) => e.meal.id !== action.id);
      const quantity = Math.min(MAX_QUANTITY, action.quantity);
      return state.map((e) => (e.meal.id === action.id ? { ...e, quantity } : e));
    }
    case diaryActions.CLEAR:
      return [];
    default:
      return state;
  }
}
