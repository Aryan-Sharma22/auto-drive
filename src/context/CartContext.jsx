import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { parseCurrencyValue } from '../data/carsData';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { currentUser, isAuthenticated, updateCurrentUser } = useAuth();

  const cartItems = useMemo(() => {
    if (!currentUser || !Array.isArray(currentUser.cart)) return [];
    return currentUser.cart.map((item) => ({
      ...item,
      priceValue: Number.isFinite(Number(item.priceValue))
        ? Number(item.priceValue)
        : parseCurrencyValue(item.price),
    }));
  }, [currentUser]);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + (Number(item.priceValue) || 0), 0),
    [cartItems]
  );

  const isInCart = useCallback(
    (title) => {
      const normalized = String(title || '').trim().toLowerCase();
      return cartItems.some((item) => String(item.title || '').trim().toLowerCase() === normalized);
    },
    [cartItems]
  );

  const addToCart = useCallback(
    (car) => {
      if (!isAuthenticated) {
        return { ok: false, reason: 'unauthenticated' };
      }

      const normalizedTitle = String(car.title || '').trim().toLowerCase();
      if (cartItems.some((item) => String(item.title || '').trim().toLowerCase() === normalizedTitle)) {
        return { ok: false, reason: 'duplicate' };
      }

      const newItem = {
        id: car.id || car.title,
        title: car.title,
        brand: car.brand || 'AutoDrive',
        type: car.homeType || car.collectionType || car.type || '',
        price: car.price || '$0',
        priceValue: Number.isFinite(Number(car.priceValue))
          ? Number(car.priceValue)
          : parseCurrencyValue(car.price),
        specs: Array.isArray(car.specs)
          ? car.specs.map((s) => `${s.label || s.collectionLabel}: ${s.value}`)
          : [],
        image: car.image || '/images/porsche911.png',
        detailsUrl: car.detailsUrl || '/car-details',
      };

      updateCurrentUser((user) => {
        const existing = Array.isArray(user.cart) ? user.cart : [];
        return { ...user, cart: [...existing, newItem] };
      });

      return { ok: true, item: newItem };
    },
    [isAuthenticated, cartItems, updateCurrentUser]
  );

  const removeFromCart = useCallback(
    (title) => {
      if (!isAuthenticated) return;
      const normalized = String(title || '').trim().toLowerCase();
      updateCurrentUser((user) => {
        const existing = Array.isArray(user.cart) ? user.cart : [];
        return {
          ...user,
          cart: existing.filter(
            (item) => String(item.title || '').trim().toLowerCase() !== normalized
          ),
        };
      });
    },
    [isAuthenticated, updateCurrentUser]
  );

  const placeDemoOrder = useCallback(
    (customer) => {
      if (!isAuthenticated || cartItems.length === 0) return null;

      const orderId = `AD-${Date.now().toString(36).toUpperCase()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

      const orderRecord = {
        id: orderId,
        placedAt: new Date().toISOString(),
        customer,
        items: [...cartItems],
        total: subtotal,
        status: 'Demo Confirmed',
      };

      updateCurrentUser((user) => {
        const orders = Array.isArray(user.orders) ? user.orders : [];
        return {
          ...user,
          cart: [],
          orders: [...orders, orderRecord],
        };
      });

      return orderRecord;
    },
    [isAuthenticated, cartItems, subtotal, updateCurrentUser]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount: cartItems.length,
        subtotal,
        isInCart,
        addToCart,
        removeFromCart,
        placeDemoOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
