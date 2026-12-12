import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../data/carsData';

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const { cartItems, subtotal, removeFromCart } = useCart();

  useEffect(() => {
    document.title = 'AutoDrive | My Cart';
  }, []);

  return (
    <>
      <Navbar />

      <main className="cart-main">
        <section className="cart-section" aria-labelledby="cart-page-title">
          <div className="container">
            <div className="cart-header">
              <p className="profile-eyebrow">AUTODRIVE SHOWROOM</p>
              <h1 id="cart-page-title">My Shopping Cart</h1>
              <p className="profile-lead">
                Review the vehicles you have selected before demo checkout.
              </p>
            </div>

            {!isAuthenticated ? (
              <div id="cart-unauthenticated" className="cart-state-card">
                <h2>Sign in to view your cart</h2>
                <p>Your cart items are saved to your AutoDrive account in this browser.</p>
                <div className="cart-state-actions">
                  <Link className="btn btn-primary" to="/login">
                    Login
                  </Link>
                  <Link className="btn btn-outline" to="/signup">
                    Sign Up
                  </Link>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              <div id="cart-empty" className="cart-state-card">
                <h2>Your cart is empty</h2>
                <p>Browse the collection to add performance and luxury vehicles to your cart.</p>
                <Link className="btn btn-primary" to="/cars">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div id="cart-content" className="cart-layout">
                <div id="cart-items-list" className="cart-items-list" aria-live="polite">
                  {cartItems.map((item, idx) => (
                    <article className="cart-item" key={`${item.title}-${idx}`}>
                      <div className="cart-item-media">
                        <img
                          src={item.image || '/images/porsche911.png'}
                          alt={item.title || 'Vehicle'}
                        />
                      </div>
                      <div className="cart-item-body">
                        <span className="cart-item-brand">{item.brand || 'AutoDrive'}</span>
                        <h2 className="cart-item-title">{item.title}</h2>
                        {item.type && <p className="cart-item-type">{item.type}</p>}
                        {Array.isArray(item.specs) && item.specs.length > 0 && (
                          <p className="cart-item-specs">{item.specs.join(' • ')}</p>
                        )}
                      </div>
                      <div className="cart-item-actions">
                        <p className="cart-item-price">
                          {item.price || formatCurrency(item.priceValue)}
                        </p>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm cart-remove-btn"
                          onClick={() => removeFromCart(item.title)}
                        >
                          Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                <aside className="cart-summary-card" aria-labelledby="cart-summary-heading">
                  <h2 id="cart-summary-heading">Order Summary</h2>
                  <div className="cart-summary-row">
                    <span>Subtotal</span>
                    <strong id="cart-subtotal">{formatCurrency(subtotal)}</strong>
                  </div>
                  <div className="cart-summary-row cart-summary-total">
                    <span>Total</span>
                    <strong id="cart-total">{formatCurrency(subtotal)}</strong>
                  </div>
                  <p className="cart-demo-note">
                    This is an academic frontend demonstration. No real payment or vehicle reservation is processed.
                  </p>
                  <Link className="btn btn-primary btn-block" to="/checkout">
                    Proceed to Checkout
                  </Link>
                  <Link className="btn btn-outline btn-block" to="/cars">
                    Continue Shopping
                  </Link>
                </aside>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer variant="compact" />
    </>
  );
}
