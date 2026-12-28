// Фото ищутся в public/images/workouts/<id>.jpg. Нет файла: показывается эмодзи
const workoutData = [
  { id: 1, title: 'Силовая: всё тело', category: 'Силовая', duration: 60, calories: 450, level: 3, reviewsCount: 87, emoji: '🏋️', description: 'Базовые упражнения на все группы мышц.', exercises: ['Приседания 4×10', 'Жим лёжа 4×8', 'Тяга в наклоне 4×10', 'Жим стоя 3×10', 'Планка 3×60 сек'] },
  { id: 2, title: 'Лёгкая пробежка', category: 'Кардио', duration: 30, calories: 280, level: 1, reviewsCount: 142, emoji: '🏃', description: 'Бег в комфортном темпе для выносливости.', exercises: ['Разминка 5 мин', 'Бег 20 мин', 'Заминка и растяжка 5 мин'] },
  { id: 3, title: 'HIIT 20 минут', category: 'HIIT', duration: 20, calories: 300, level: 4, reviewsCount: 65, emoji: '⚡', description: 'Интервалы 40 сек работы и 20 сек отдыха.', exercises: ['Бёрпи', 'Прыжки на месте', 'Скалолаз', 'Выпады с прыжком', 'Отжимания'] },
  { id: 4, title: 'Утренняя йога', category: 'Йога', duration: 40, calories: 150, level: 1, reviewsCount: 98, emoji: '🧘', description: 'Мягкая растяжка и дыхание для начала дня.', exercises: ['Поза кошки-коровы', 'Собака мордой вниз', 'Поза воина', 'Поза ребёнка'] },
  { id: 5, title: 'Тренировка ног', category: 'Силовая', duration: 55, calories: 400, level: 4, reviewsCount: 54, emoji: '🦵', description: 'Акцент на квадрицепсы, ягодицы и бицепс бедра.', exercises: ['Приседания со штангой 5×6', 'Румынская тяга 4×8', 'Выпады 3×12', 'Подъём на носки 4×15'] },
  { id: 6, title: 'Велотренировка', category: 'Кардио', duration: 45, calories: 380, level: 2, reviewsCount: 76, emoji: '🚴', description: 'Равномерная езда с короткими ускорениями.', exercises: ['Разминка 5 мин', '4 ускорения по 2 мин', 'Спокойный темп 25 мин', 'Заминка 5 мин'] },
  { id: 7, title: 'Кор и пресс', category: 'Силовая', duration: 25, calories: 180, level: 2, reviewsCount: 110, emoji: '🔥', description: 'Короткая тренировка мышц кора.', exercises: ['Скручивания 3×20', 'Подъём ног 3×15', 'Русские скручивания 3×20', 'Планка 3×45 сек'] },
  { id: 8, title: 'Табата', category: 'HIIT', duration: 24, calories: 260, level: 5, reviewsCount: 45, emoji: '⏱️', description: '20 сек на пределе и 10 сек отдыха, 8 раундов.', exercises: ['Приседания с прыжком', 'Отжимания', 'Бёрпи', 'Высокие колени'] },
];

export const workouts = workoutData.map((w) => ({ ...w, imageUrl: `/images/workouts/${w.id}.jpg` }));
