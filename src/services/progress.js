// Записи дневника прогресса (вес и заметки)
import { loadArray, saveJSON } from './storage';

const KEY = 'fittrack_progress';

export const loadRecords = () => loadArray(KEY);

export function addRecord(record) {
  saveJSON(KEY, [...loadRecords(), record]);
}
