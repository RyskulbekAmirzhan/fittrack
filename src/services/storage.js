// Безопасная работа с localStorage: приватный режим или битый JSON не ломают приложение
export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

// Массив или пустой массив, если в хранилище что-то другое
export function loadArray(key) {
  const value = loadJSON(key, []);
  return Array.isArray(value) ? value : [];
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* хранилище переполнено или недоступно: просто не сохраняем */
  }
}
