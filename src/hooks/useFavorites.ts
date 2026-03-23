import { useState, useEffect, useCallback } from 'react';

export interface FavoritePair {
  from: string;
  to: string;
}

const STORAGE_KEY = 'currencyxchange-favorites';

function loadFavorites(): FavoritePair[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return [
    { from: 'USD', to: 'EUR' },
    { from: 'GBP', to: 'USD' },
    { from: 'USD', to: 'JPY' },
  ];
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoritePair[]>(loadFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = useCallback(
    (from: string, to: string) =>
      favorites.some(f => f.from === from && f.to === to),
    [favorites]
  );

  const toggleFavorite = useCallback((from: string, to: string) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.from === from && f.to === to);
      if (exists) return prev.filter(f => !(f.from === from && f.to === to));
      return [...prev, { from, to }];
    });
  }, []);

  const removeFavorite = useCallback((from: string, to: string) => {
    setFavorites(prev => prev.filter(f => !(f.from === from && f.to === to)));
  }, []);

  return { favorites, isFavorite, toggleFavorite, removeFavorite };
}
