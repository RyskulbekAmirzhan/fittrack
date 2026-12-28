// Аватар с инициалами. Рисуем SVG сами и отдаём как data URL: не нужен внешний сервис,
// и имена пользователей никуда не отправляются. Из инициалов оставляем только буквы и цифры
export function avatarUrl(name) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.replace(/[^\p{L}\p{N}]/gu, '').charAt(0).toUpperCase())
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#15803d"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="42" fill="#fff">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Сегодняшняя дата в формате 2026-12-05 по местному времени
export function todayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// 2026-12-05 → 05.12.2026
export function formatDate(iso) {
  const [year, month, day] = String(iso).slice(0, 10).split('-');
  return `${day}.${month}.${year}`;
}

// Простой хэш (djb2). Не криптография: нужен только чтобы не хранить пароль открытым текстом
export function simpleHash(text) {
  let hash = 5381;
  for (let i = 0; i < text.length; i++) {
    hash = (hash * 33) ^ text.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}
