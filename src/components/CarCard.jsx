import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { useCart } from '../context/CartContext';

const CarCard = React.memo(function CarCard({ car, variant = 'home' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isInCart, addToCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [cartFeedback, setCartFeedback] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const saved = isFavorite(car.title);
  const inCart = isInCart(car.title);

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const res = toggleFavorite(car);
    if (!res.ok && res.reason === 'unauthenticated') {
      navigate('/login', {
        state: { from: location, message: 'Please log in to save favorite cars.' },
      });
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const res = addToCart(car);
    if (!res.ok) {
      if (res.reason === 'unauthenticated') {
        navigate('/login', {
          state: { from: location, message: 'Please log in to add cars to your cart.' },
        });
        return;
      }
      if (res.reason === 'duplicate') {
        setCartFeedback('Already in Cart');
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCartFeedback(''), 1400);
        return;
      }
    }
    setCartFeedback('Added to Cart');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCartFeedback(''), 1400);
  };

  const displayTitle =
    variant === 'similar' && car.shortTitle ? car.shortTitle : car.title;
  const displayType =
    variant === 'collection' ? car.collectionType : car.homeType;
  const primaryDetailsLabel =
    variant === 'collection' ? 'Full Specs' : variant === 'similar' ? 'View Specs' : 'Details';
  const secondaryActionLabel =
    variant === 'collection' ? 'Book Drive' : 'Test Drive';
  const purchaseLinkLabel =
    variant === 'collection' ? 'Purchase Details →' : 'Purchase Info →';

  const cartButtonText = cartFeedback || (inCart ? 'In Cart' : 'Add to Cart');

  return (
    <article className="car-card">
      <div className="car-card-media">
        <img src={car.image} alt={car.alt || car.title} loading="lazy" />
        <span className="car-card-brand">{car.brand}</span>
        <span className="car-card-price-tag">{car.price}</span>
        <button
          type="button"
          className={`favorite-toggle-btn${saved ? ' is-favorite' : ''}`}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from favorite cars' : 'Add to favorite cars'}
          title={saved ? 'Remove from favorite cars' : 'Save to favorite cars'}
          onClick={handleToggleFavorite}
        >
          <span aria-hidden="true">{saved ? '♥' : '♡'}</span>
        </button>
      </div>

      <div className="car-card-body">
        <span className="car-card-type">{displayType}</span>
        <h3 className="car-card-title">{displayTitle}</h3>

        {variant !== 'similar' && (
          <div className="car-card-specs">
            {car.specs.map((spec) => (
              <div className="spec-pill" key={spec.label}>
                <span className="spec-pill-label">
                  {variant === 'collection' ? spec.collectionLabel : spec.label}
                </span>
                <span className="spec-pill-val">{spec.value}</span>
              </div>
            ))}
          </div>
        )}

        <div className="car-card-actions">
          <Link to={car.detailsUrl || `/car-details/${car.id}`} className="btn btn-outline btn-sm">
            {primaryDetailsLabel}
          </Link>
          <Link to="/test-drive" className="btn btn-primary btn-sm">
            {secondaryActionLabel}
          </Link>
        </div>

        {variant !== 'similar' && (
          <div className="car-card-links">
            <Link to="/rent">{car.rentDailyLabel}</Link>
            <Link to="/purchase">{purchaseLinkLabel}</Link>
          </div>
        )}

        <button
          type="button"
          className="btn btn-outline btn-sm car-card-cart-btn"
          aria-label={inCart ? 'Already in cart' : 'Add car to cart'}
          onClick={handleAddToCart}
        >
          {cartButtonText}
        </button>
      </div>
    </article>
  );
});

export default CarCard;
