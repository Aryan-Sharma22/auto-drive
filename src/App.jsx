import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import ProtectedRoute from './components/ProtectedRoute';

const Splash = lazy(() => import('./pages/Splash'));
const Home = lazy(() => import('./pages/Home'));
const Cars = lazy(() => import('./pages/Cars'));
const CarDetails = lazy(() => import('./pages/CarDetails'));
const Rent = lazy(() => import('./pages/Rent'));
const Purchase = lazy(() => import('./pages/Purchase'));
const TestDrive = lazy(() => import('./pages/TestDrive'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const FavoriteCars = lazy(() => import('./pages/FavoriteCars'));
const Profile = lazy(() => import('./pages/Profile'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <FavoritesProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Suspense
                fallback={
                  <div
                    style={{
                      minHeight: '100vh',
                      display: 'grid',
                      placeItems: 'center',
                      background: 'var(--bg-body)',
                      color: 'var(--text-main)',
                    }}
                  >
                    Loading AutoDrive...
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<Splash />} />
                  <Route path="/home" element={<Home />} />
                  <Route path="/cars" element={<Cars />} />
                  <Route path="/car-details" element={<CarDetails />} />
                  <Route path="/car-details/:carId" element={<CarDetails />} />
                  <Route path="/rent" element={<Rent />} />
                  <Route path="/purchase" element={<Purchase />} />
                  <Route path="/test-drive" element={<TestDrive />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                  <Route path="/favorites" element={<ProtectedRoute><FavoriteCars /></ProtectedRoute>} />
                  <Route path="/favorite-cars" element={<ProtectedRoute><FavoriteCars /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </BrowserRouter>
          </FavoritesProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
