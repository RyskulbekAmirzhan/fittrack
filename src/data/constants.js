export const MEAL_CATEGORIES = ['Завтрак', 'Обед', 'Ужин', 'Перекус'];
export const WORKOUT_CATEGORIES = ['Силовая', 'Кардио', 'HIIT', 'Йога'];
export const PAGE_SIZE = 6; // блюд на одной странице каталога

export const SORT_OPTIONS = [
  { value: 'default', label: 'Без сортировки' },
  { value: 'calories-asc', label: 'Калории: по возрастанию' },
  { value: 'calories-desc', label: 'Калории: по убыванию' },
  { value: 'protein-desc', label: 'Больше белка' },
  { value: 'rating-desc', label: 'По рейтингу' },
];

// Дневная норма. В реальном приложении она считалась бы по росту, весу и цели
export const DAILY_GOALS = { calories: 2200, protein: 120, fat: 70, carbs: 250 };

export const COUNTRIES = ['Казахстан', 'Россия', 'Узбекистан', 'Кыргызстан', 'Другая страна'];
export const GENDERS = [
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' },
];
export const SKILLS = [
  { value: 'Силовые тренировки', label: 'Силовые тренировки' },
  { value: 'Кардио и бег', label: 'Кардио и бег' },
  { value: 'Йога и растяжка', label: 'Йога и растяжка' },
  { value: 'Подсчёт КБЖУ', label: 'Подсчёт КБЖУ' },
];
