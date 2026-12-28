import { useEffect, useState } from 'react';
import { loadJSON, saveJSON } from '../services/storage';

// Как useState, но значение сохраняется в localStorage и читается при старте
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => loadJSON(key, initialValue));

  useEffect(() => {
    saveJSON(key, value);
  }, [key, value]);

  return [value, setValue];
}
