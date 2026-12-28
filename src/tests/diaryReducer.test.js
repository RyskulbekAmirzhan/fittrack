import { describe, expect, it } from 'vitest';
import { diaryActions, diaryReducer, MAX_QUANTITY } from '../context/diaryReducer';

const meal = { id: 1, name: 'Овсянка', calories: 300, protein: 10, fat: 5, carbs: 50 };
const add = (state, quantity) => diaryReducer(state, { type: diaryActions.ADD, meal, quantity });

describe('diaryReducer', () => {
  it('ADD добавляет новую запись', () => {
    expect(add([], 1)).toEqual([{ meal, quantity: 1 }]);
  });
  it('ADD того же блюда увеличивает порции, а не дублирует', () => {
    const state = add(add([], 1), 2);
    expect(state).toHaveLength(1);
    expect(state[0].quantity).toBe(3);
  });
  it('ADD не превышает максимум порций', () => {
    expect(add(add([], MAX_QUANTITY), 5)[0].quantity).toBe(MAX_QUANTITY);
  });
  it('REMOVE удаляет запись', () => {
    expect(diaryReducer(add([], 1), { type: diaryActions.REMOVE, id: 1 })).toEqual([]);
  });
  it('SET_QUANTITY меняет количество', () => {
    expect(diaryReducer(add([], 1), { type: diaryActions.SET_QUANTITY, id: 1, quantity: 4 })[0].quantity).toBe(4);
  });
  it('SET_QUANTITY меньше 1 удаляет запись', () => {
    expect(diaryReducer(add([], 1), { type: diaryActions.SET_QUANTITY, id: 1, quantity: 0 })).toEqual([]);
  });
  it('CLEAR очищает дневник', () => {
    expect(diaryReducer(add([], 3), { type: diaryActions.CLEAR })).toEqual([]);
  });
  it('неизвестное действие не меняет состояние', () => {
    const state = add([], 1);
    expect(diaryReducer(state, { type: 'неизвестно' })).toBe(state);
  });
  it('редьюсер не мутирует исходное состояние', () => {
    const state = add([], 1);
    const copy = JSON.parse(JSON.stringify(state));
    diaryReducer(state, { type: diaryActions.SET_QUANTITY, id: 1, quantity: 7 });
    expect(state).toEqual(copy);
  });
});
