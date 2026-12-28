// Имитация сервера авторизации. Аккаунты лежат в localStorage, пароль хранится только в виде хэша.
// Имитация сервера: аккаунты лежат в localStorage. В реальном сервисе проверку делает бэкенд.
import { loadJSON, saveJSON } from './storage';
import { avatarUrl, simpleHash } from '../utils/helpers';

const ACCOUNTS_KEY = 'fittrack_accounts';
export const SESSION_KEY = 'fittrack_user';
const NETWORK_DELAY = 300; // «сеть» отвечает не мгновенно

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Демо-аккаунт, чтобы можно было войти без регистрации
export const DEMO_ACCOUNT = {
  name: 'Ryskulbek Amirzhan',
  email: 'demo@fittrack.kz',
  passwordHash: simpleHash('123456'),
  age: 20,
  country: 'Казахстан',
  gender: 'male',
  skills: ['Силовые тренировки'],
  about: 'Демо-аккаунт FitTrack',
};

function loadAccounts() {
  const saved = loadJSON(ACCOUNTS_KEY, null);
  return Array.isArray(saved) && saved.length > 0 ? saved : [DEMO_ACCOUNT];
}

// Пользователь для интерфейса: без хэша пароля
function toPublicUser({ passwordHash, ...user }) {
  return { ...user, role: 'Спортсмен', avatarUrl: avatarUrl(user.name) };
}

export async function registerAccount(data) {
  await wait(NETWORK_DELAY);
  const email = data.email.trim().toLowerCase();
  const accounts = loadAccounts();
  if (accounts.some((a) => a.email === email)) {
    throw new Error('Пользователь с таким email уже зарегистрирован');
  }
  const account = {
    name: data.name.trim(),
    email,
    passwordHash: simpleHash(data.password),
    age: data.age,
    country: data.country,
    gender: data.gender,
    skills: data.skills,
    about: (data.about ?? '').trim(),
  };
  saveJSON(ACCOUNTS_KEY, [...accounts, account]);
  return toPublicUser(account);
}

export async function loginAccount({ email, password }) {
  await wait(NETWORK_DELAY);
  const account = loadAccounts().find((a) => a.email === email.trim().toLowerCase());
  if (!account || account.passwordHash !== simpleHash(password)) {
    throw new Error('Неверный email или пароль');
  }
  return toPublicUser(account);
}

// «Токен» сессии: при «Запомнить меня» живёт в localStorage, иначе только до закрытия вкладки
export function saveSession(user, remember) {
  const json = JSON.stringify(user);
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, json);
  } catch {
    /* хранилище недоступно */
  }
}

export function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* хранилище недоступно */
  }
}
