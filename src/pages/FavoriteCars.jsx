import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';

export default function FavoriteCars() {
  const { isAuthenticated } = useAuth();
  const { favoriteCars, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'AutoDrive | Favorite Cars';
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      const timer = setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, navigate]);

  return (
    <>
      <Navbar />

      <main className="favorites-main">
        <section className="favorites-section" aria-labelledby="favorites-page-title">
          <div className="container">
            <div className="favorites-header">
              <p className="profile-eyebrow">YOUR PERSONAL GARAGE</p>
              <h1 id="favorites-page-title">Favorite Cars</h1>
              <p className="profile-lead">
                Vehicles you have saved for quick comparison and showroom access.
              </p>
            </div>

            {!isAuthenticated ? (
              <div
                id="favorites-state"
                className="favorites-state"
                role="status"
                aria-live="polite"
              >
                <p id="favorites-state-message">
                  You are not signed in. Redirecting you to sign in…
                </p>
                <Link className="profile-text-link" to="/login">
                  Go to sign in
                </Link>
              </div>
            ) : favoriteCars.length === 0 ? (
              <div id="favorites-empty" className="favorites-empty">
                <h2>Your garage is waiting</h2>
                <p>Tap the heart icon on any vehicle in the collection to save it here.</p>
                <Link className="btn btn-primary" to="/cars">
                  Explore the collection
                </Link>
              </div>
            ) : (
              <div
                id="favorite-cars-grid"
                className="grid-3 favorite-cars-grid"
                aria-live="polite"
              >
                {favoriteCars.map((car, idx) => (
                  <article className="car-card" key={`${car.title}-${idx}`}>
                    <div className="car-card-media">
                      <img
                        src={car.image || '/images/porsche911.png'}
                        alt={car.title || 'Favorite vehicle'}
                        loading="lazy"
                      />
                      <span className="car-card-brand">{car.brand || 'AutoDrive'}</span>
                      {car.price && <span className="car-card-price-tag">{car.price}</span>}
                      <button
                        type="button"
                        className="favorite-toggle-btn is-favorite"
                        aria-pressed="true"
                        aria-label="Remove from favorite cars"
                        title="Remove from favorite cars"
                        onClick={() => toggleFavorite(car)}
                      >
                        <span aria-hidden="true">♥</span>
                      </button>
                    </div>
                    <div className="car-card-body">
                      {car.type && <span className="car-card-type">{car.type}</span>}
                      <h2 className="car-card-title">{car.title}</h2>
                      {Array.isArray(car.specs) && car.specs.length > 0 && (
                        <div className="car-card-specs">
                          {car.specs.map((specText, sIdx) => {
                            const parts = String(specText).split(':');
                            const label = parts.length > 1 ? parts[0].trim() : 'Spec';
                            const value =
                              parts.length > 1 ? parts.slice(1).join(':').trim() : specText;
                            return (
                              <div className="spec-pill" key={`${label}-${sIdx}`}>
                                <span className="spec-pill-label">{label}</span>
                                <span className="spec-pill-val">{value}</span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      <div className="car-card-actions">
                        <Link
                          className="btn btn-outline btn-sm"
                          to={car.detailsUrl || '/car-details'}
                        >
                          Details
                        </Link>
                        <Link className="btn btn-primary btn-sm" to="/cars">
                          View Collection
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer variant="compact" />
    </>
  );
}
