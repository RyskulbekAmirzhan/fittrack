import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import useFetch from '../hooks/useFetch';
import { mockFetch } from './helpers';

describe('useFetch', () => {
  it('сначала loading, потом данные', async () => {
    mockFetch({ '/api/x': { ok: 1 } });
    const { result } = renderHook(() => useFetch('/api/x'));
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual({ ok: 1 });
    expect(result.current.error).toBeNull();
  });

  it('ошибка 500: response.ok = false превращается в сообщение', async () => {
    mockFetch({ '/api/x': { status: 500 } });
    const { result } = renderHook(() => useFetch('/api/x'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toContain('500');
    expect(result.current.data).toBeNull();
  });

  it('сетевая ошибка: понятный текст для пользователя', async () => {
    mockFetch({ '/api/x': new TypeError('Failed to fetch') });
    const { result } = renderHook(() => useFetch('/api/x'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toContain('Не удалось загрузить');
  });

  it('refetch повторяет запрос', async () => {
    const fetchMock = mockFetch({ '/api/x': [1] });
    const { result } = renderHook(() => useFetch('/api/x'));
    await waitFor(() => expect(result.current.loading).toBe(false));
    act(() => result.current.refetch());
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  });

  it('смена адреса запускает новый запрос', async () => {
    const fetchMock = mockFetch({ '/api/a': 'A', '/api/b': 'B' });
    const { result, rerender } = renderHook(({ url }) => useFetch(url), { initialProps: { url: '/api/a' } });
    await waitFor(() => expect(result.current.data).toBe('A'));
    rerender({ url: '/api/b' });
    await waitFor(() => expect(result.current.data).toBe('B'));
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
