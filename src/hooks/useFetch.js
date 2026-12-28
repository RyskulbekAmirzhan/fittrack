import { useCallback, useEffect, useState } from 'react';
import { fetchJson, getErrorMessage } from '../services/api';

// Кастомный хук: вся работа с API спрятана здесь. Компонент получает готовые data / loading / error
export default function useFetch(url) {
  const [data, setData] = useState(null); // полученные данные
  const [loading, setLoading] = useState(true); // идёт ли запрос
  const [error, setError] = useState(null); // текст ошибки или null
  const [reloadKey, setReloadKey] = useState(0); // меняем число, чтобы повторить запрос

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        setData(await fetchJson(url, { signal: controller.signal }));
      } catch (err) {
        if (err.name === 'AbortError') return; // запрос отменили сами: это не ошибка
        setError(getErrorMessage(err));
      } finally {
        // если запрос отменён, новый уже запущен и сам управляет loading
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort(); // смена адреса или уход со страницы отменяет запрос
  }, [url, reloadKey]);

  // refetch меняет reloadKey, он лежит в зависимостях эффекта, и запрос выполняется заново
  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  return { data, loading, error, refetch };
}
