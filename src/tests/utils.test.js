import { describe, expect, it } from 'vitest';
import { isEmail, isNumeric, validateDynamicField, validateDynamicForm, validateLoginField, validateRegisterField } from '../utils/validators';
import { calcTotals, filterMeals, paginate, sortMeals, topRated, toDiaryMeal } from '../utils/meals';
import { avatarUrl, formatDate, simpleHash } from '../utils/helpers';

const meals = [
  { id: 1, name: 'Овсянка', category: 'Завтрак', calories: 300, protein: 10, rating: 4.5, reviewsCount: 10 },
  { id: 2, name: 'Гречка', category: 'Обед', calories: 480, protein: 40, rating: 4.9, reviewsCount: 5 },
  { id: 3, name: 'Салат', category: 'Обед', calories: 150, protein: 5, rating: 4.9, reviewsCount: 50 },
];

describe('validators', () => {
  it('isEmail', () => {
    expect(isEmail('a@b.co')).toBe(true);
    expect(isEmail('a@b')).toBe(false);
    expect(isEmail('без пробелов@нет')).toBe(false);
  });
  it('isNumeric', () => {
    expect(isNumeric('72.5')).toBe(true);
    expect(isNumeric('')).toBe(false);
    expect(isNumeric('abc')).toBe(false);
  });
  it('validateLoginField', () => {
    expect(validateLoginField('email', { email: '' })).toBe('Введите email');
    expect(validateLoginField('email', { email: 'x' })).toBe('Введите корректный email');
    expect(validateLoginField('email', { email: 'a@b.co' })).toBe('');
    expect(validateLoginField('password', { password: '' })).toBe('Введите пароль');
  });
  it('validateRegisterField: пароль и возраст', () => {
    expect(validateRegisterField('password', { password: '123' })).toContain('6');
    expect(validateRegisterField('password', { password: '123456' })).toBe('');
    expect(validateRegisterField('age', { age: '' })).toBe('Введите возраст');
    expect(validateRegisterField('age', { age: '17' })).toContain('18');
    expect(validateRegisterField('age', { age: '18' })).toBe('');
    expect(validateRegisterField('skills', { skills: [] })).not.toBe('');
  });
  it('validateDynamicField учитывает required и тип', () => {
    expect(validateDynamicField({ type: 'text', required: true }, '')).toBe('Обязательное поле');
    expect(validateDynamicField({ type: 'text', required: false }, '')).toBe('');
    expect(validateDynamicField({ type: 'email', required: false }, 'x')).toBe('Введите корректный email');
    expect(validateDynamicField({ type: 'number', required: true }, 'abc')).toBe('Введите число');
    expect(validateDynamicField({ type: 'number', required: true }, '70')).toBe('');
  });
  it('validateDynamicForm собирает ошибки по id', () => {
    const fields = [{ id: 'a', type: 'text', required: true }, { id: 'b', type: 'text', required: false }];
    expect(validateDynamicForm(fields, {})).toEqual({ a: 'Обязательное поле' });
  });
});

describe('avatarUrl', () => {
  it('рисует инициалы и не пропускает спецсимволы в SVG', () => {
    expect(decodeURIComponent(avatarUrl('Ryskulbek Amirzhan'))).toContain('>RA</text>');
    expect(decodeURIComponent(avatarUrl('<b'))).toContain('>B</text>');
  });
});

describe('meals utils', () => {
  it('calcTotals считает КБЖУ с учётом порций', () => {
    const entries = [
      { meal: { calories: 300, protein: 10, fat: 5, carbs: 50 }, quantity: 2 },
      { meal: { calories: 100, protein: 1, fat: 1, carbs: 1 }, quantity: 1 },
    ];
    expect(calcTotals(entries)).toEqual({ calories: 700, protein: 21, fat: 11, carbs: 101 });
  });
  it('calcTotals пустого дневника — нули', () => {
    expect(calcTotals([])).toEqual({ calories: 0, protein: 0, fat: 0, carbs: 0 });
  });
  it('filterMeals по тексту и категории', () => {
    expect(filterMeals(meals, { query: 'греч' })).toHaveLength(1);
    expect(filterMeals(meals, { category: 'Обед' })).toHaveLength(2);
    expect(filterMeals(meals, { query: 'сал', category: 'Завтрак' })).toHaveLength(0);
    expect(filterMeals(meals)).toHaveLength(3);
  });
  it('sortMeals не меняет исходный массив', () => {
    const sorted = sortMeals(meals, 'calories-asc');
    expect(sorted.map((m) => m.id)).toEqual([3, 1, 2]);
    expect(meals.map((m) => m.id)).toEqual([1, 2, 3]);
    expect(sortMeals(meals, 'default')).toBe(meals);
  });
  it('paginate режет на страницы и не выходит за границы', () => {
    const items = [1, 2, 3, 4, 5];
    expect(paginate(items, 1, 2)).toEqual({ items: [1, 2], totalPages: 3, page: 1 });
    expect(paginate(items, 3, 2).items).toEqual([5]);
    expect(paginate(items, 99, 2).page).toBe(3);
    expect(paginate(items, 0, 2).page).toBe(1);
    expect(paginate([], 1, 2).totalPages).toBe(1);
  });
  it('topRated: по рейтингу, при равенстве по числу отзывов', () => {
    expect(topRated(meals, 2).map((m) => m.id)).toEqual([3, 2]);
  });
  it('toDiaryMeal оставляет только нужные поля', () => {
    expect(Object.keys(toDiaryMeal({ id: 1, name: 'a', emoji: 'e', grams: 1, calories: 1, protein: 1, fat: 1, carbs: 1, rating: 5, description: 'x' }))).toHaveLength(8);
  });
});

describe('helpers', () => {
  it('formatDate', () => expect(formatDate('2026-12-05')).toBe('05.12.2026'));
  it('simpleHash: одинаковый для одинаковых строк и разный для разных', () => {
    expect(simpleHash('123456')).toBe(simpleHash('123456'));
    expect(simpleHash('123456')).not.toBe(simpleHash('1234567'));
  });
});
