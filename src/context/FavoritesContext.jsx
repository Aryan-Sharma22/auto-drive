import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { useAuth } from './AuthContext';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { currentUser, isAuthenticated, updateCurrentUser } = useAuth();

  const favoriteCars = useMemo(() => {
    if (!currentUser || !Array.isArray(currentUser.favoriteCars)) return [];
    return currentUser.favoriteCars;
  }, [currentUser]);

  const isFavorite = useCallback(
    (title) => {
      const normalized = String(title || '').trim().toLowerCase();
      return favoriteCars.some(
        (car) => String(car.title || '').trim().toLowerCase() === normalized
      );
    },
    [favoriteCars]
  );

  const toggleFavorite = useCallback(
    (car) => {
      if (!isAuthenticated) {
        return { ok: false, reason: 'unauthenticated' };
      }

      const normalized = String(car.title || '').trim().toLowerCase();
      let nowSaved = false;

      updateCurrentUser((user) => {
        const existing = Array.isArray(user.favoriteCars) ? user.favoriteCars : [];
        const foundIndex = existing.findIndex(
          (item) => String(item.title || '').trim().toLowerCase() === normalized
        );

        if (foundIndex >= 0) {
          nowSaved = false;
          const next = [...existing];
          next.splice(foundIndex, 1);
          return { ...user, favoriteCars: next };
        }

        nowSaved = true;
        const entry = {
          id: car.id || car.title,
          title: car.title,
          brand: car.brand || 'AutoDrive',
          type: car.homeType || car.collectionType || car.type || '',
          price: car.price || '',
          specs: Array.isArray(car.specs)
            ? car.specs.map((s) => `${s.label || s.collectionLabel}: ${s.value}`)
            : [],
          image: car.image || '/images/porsche911.png',
          detailsUrl: car.detailsUrl || '/car-details',
        };
        return { ...user, favoriteCars: [...existing, entry] };
      });

      return { ok: true, saved: nowSaved };
    },
    [isAuthenticated, updateCurrentUser]
  );

  return (
    <FavoritesContext.Provider value={{ favoriteCars, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return ctx;
}
