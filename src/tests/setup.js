import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

// В jsdom нет window.scrollTo (Layout вызывает его при смене страницы). Подставляем заглушку
window.scrollTo = vi.fn();

// jsdom не умеет открывать <dialog>: повторяем главное, атрибут open
HTMLDialogElement.prototype.showModal = function showModal() {
  this.open = true;
};
HTMLDialogElement.prototype.close = function close() {
  this.open = false;
};

// После каждого теста убираем за собой, чтобы тесты не влияли друг на друга
afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  vi.unstubAllGlobals();
});
