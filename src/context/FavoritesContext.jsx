import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { loadArray, saveJSON } from '../services/storage';

const FavoritesContext = createContext(null);
const KEY = 'fittrack_favorites';

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(() => loadArray(KEY));

  useEffect(() => {
    saveJSON(KEY, ids);
  }, [ids]);

  const toggleFavorite = useCallback(
    (id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    []
  );
  const isFavorite = useCallback((id) => ids.includes(id), [ids]);

  const value = useMemo(() => ({ ids, toggleFavorite, isFavorite }), [ids, toggleFavorite, isFavorite]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
FavoritesProvider.propTypes = { children: PropTypes.node };

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites нужно вызывать внутри FavoritesProvider');
  return ctx;
}
