// Единое место для всех HTTP-запросов приложения: адреса и функция fetchJson.
// Компоненты и хуки не знают, куда именно ходят, они берут адрес из endpoints.

const LOCAL_API = '/api'; // статические JSON-файлы из папки public/api
const REMOTE_API = 'https://jsonplaceholder.typicode.com'; // публичное тестовое API

export const endpoints = {
  meals: `${LOCAL_API}/meals.json`,
  users: `${REMOTE_API}/users`,
  user: (id) => `${REMOTE_API}/users/${id}`,
};

// Ошибка «сервер ответил, но с кодом 4xx или 5xx». Её текст можно показывать пользователю
export class HttpError extends Error {
  constructor(status) {
    super(`Сервер вернул ошибку (${status})`);
    this.name = 'HttpError';
    this.status = status;
  }
}

// fetch НЕ считает 404 и 500 ошибкой, поэтому проверяем response.ok сами
export async function fetchJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) throw new HttpError(response.status);
  return response.json();
}

// Понятное сообщение для пользователя из любой ошибки запроса
export function getErrorMessage(error) {
  if (error instanceof HttpError) return error.message;
  return 'Не удалось загрузить данные. Проверь интернет и попробуй ещё раз.';
}
