import { useEffect, useState } from 'react';

// Возвращает значение с задержкой: меняется, только когда пользователь перестал вводить
export default function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // новый символ сбрасывает таймер
  }, [value, delay]);

  return debounced;
}
