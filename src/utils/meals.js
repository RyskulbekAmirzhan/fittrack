// Чистые функции для работы с блюдами. Их удобно тестировать отдельно от компонентов

// В дневник кладём только нужные поля блюда («снимок» на момент добавления)
export function toDiaryMeal({ id, name, emoji, grams, calories, protein, fat, carbs }) {
  return { id, name, emoji, grams, calories, protein, fat, carbs };
}

// Сумма КБЖУ по записям дневника
export function calcTotals(entries) {
  return entries.reduce(
    (acc, { meal, quantity }) => ({
      calories: acc.calories + meal.calories * quantity,
      protein: acc.protein + meal.protein * quantity,
      fat: acc.fat + meal.fat * quantity,
      carbs: acc.carbs + meal.carbs * quantity,
    }),
    { calories: 0, protein: 0, fat: 0, carbs: 0 }
  );
}

export function filterMeals(meals, { query = '', category = 'Все' } = {}) {
  const q = query.trim().toLowerCase();
  return meals.filter(
    (m) => (category === 'Все' || m.category === category) && m.name.toLowerCase().includes(q)
  );
}

const sorters = {
  'calories-asc': (a, b) => a.calories - b.calories,
  'calories-desc': (a, b) => b.calories - a.calories,
  'protein-desc': (a, b) => b.protein - a.protein,
  'rating-desc': (a, b) => b.rating - a.rating,
};

export function sortMeals(meals, sortBy) {
  const compare = sorters[sortBy];
  return compare ? [...meals].sort(compare) : meals;
}

// Одна страница списка. Номер страницы не выходит за границы
export function paginate(items, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), totalPages, page: safePage };
}

// Лучшие блюда: по рейтингу, затем по числу отзывов
export function topRated(meals, count = 3) {
  return [...meals]
    .sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount)
    .slice(0, count);
}
