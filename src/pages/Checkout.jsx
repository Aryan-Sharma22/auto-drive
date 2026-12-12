import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../data/carsData';

export default function Checkout() {
  const { currentUser, isAuthenticated } = useAuth();
  const { cartItems, subtotal, placeDemoOrder } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    document.title = 'AutoDrive | Demo Checkout';
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      const timer = setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1800);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (currentUser) {
      setCustomer({
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        address: currentUser.address || currentUser.city || '',
      });
    }
  }, [currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmed = {
      name: customer.name.trim(),
      email: customer.email.trim(),
      phone: customer.phone.trim(),
      address: customer.address.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.phone || !trimmed.address) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    const order = placeDemoOrder(trimmed);
    if (order) {
      setConfirmedOrder(order);
    }
  };

  return (
    <>
      <Navbar />

      <main className="cart-main">
        <section className="cart-section" aria-labelledby="checkout-page-title">
          <div className="container">
            <div className="cart-header">
              <p className="profile-eyebrow">DEMO PURCHASE</p>
              <h1 id="checkout-page-title">Review &amp; Confirm</h1>
              <p className="profile-lead">
                Complete a simulated showroom order for the vehicles in your cart.
              </p>
            </div>

            {!isAuthenticated ? (
              <div id="checkout-state" className="cart-state-card" role="status" aria-live="polite">
                <p id="checkout-state-message">
                  You are not signed in. Redirecting you to sign in…
                </p>
                <Link className="profile-text-link" to="/login">
                  Go to sign in
                </Link>
              </div>
            ) : confirmedOrder ? (
              <div id="checkout-confirmation" className="cart-state-card">
                <h2>Demo Order Confirmed</h2>
                <p id="checkout-order-id">Order Reference: {confirmedOrder.id}</p>
                <p>
                  This is a simulated showroom order created for academic demonstration purposes. No payment has been processed.
                </p>
                <div className="cart-state-actions">
                  <Link className="btn btn-primary" to="/cars">
                    Continue Shopping
                  </Link>
                  <Link className="btn btn-outline" to="/home">
                    Back to Home
                  </Link>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              <div id="checkout-empty" className="cart-state-card">
                <h2>Your cart is empty</h2>
                <p>Add at least one vehicle from the collection before checking out.</p>
                <Link className="btn btn-primary" to="/cars">
                  Browse Cars
                </Link>
              </div>
            ) : (
              <div id="checkout-content" className="cart-layout">
                <form id="checkout-form" className="form-card" noValidate onSubmit={handleSubmit}>
                  <h2>Buyer Details</h2>
                  <p className="cart-demo-note">
                    Academic demo checkout only. No real financial transaction or booking is created.
                  </p>

                  {errorMsg && (
                    <p
                      id="checkout-error"
                      className="profile-form-message"
                      role="alert"
                      aria-live="assertive"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="form-group">
                    <label htmlFor="checkout-name">Full Name</label>
                    <input
                      id="checkout-name"
                      name="name"
                      type="text"
                      className="form-control"
                      required
                      value={customer.name}
                      onChange={(e) =>
                        setCustomer((prev) => ({ ...prev, name: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-email">Email Address</label>
                    <input
                      id="checkout-email"
                      name="email"
                      type="email"
                      className="form-control"
                      required
                      value={customer.email}
                      onChange={(e) =>
                        setCustomer((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-phone">Phone Number</label>
                    <input
                      id="checkout-phone"
                      name="phone"
                      type="tel"
                      className="form-control"
                      required
                      value={customer.phone}
                      onChange={(e) =>
                        setCustomer((prev) => ({ ...prev, phone: e.target.value }))
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="checkout-address">Delivery City / Address</label>
                    <textarea
                      id="checkout-address"
                      name="address"
                      rows="3"
                      className="form-control"
                      required
                      value={customer.address}
                      onChange={(e) =>
                        setCustomer((prev) => ({ ...prev, address: e.target.value }))
                      }
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block">
                    Place Demo Order
                  </button>
                </form>

                <aside className="cart-summary-card" aria-labelledby="checkout-summary-heading">
                  <h2 id="checkout-summary-heading">Order Review</h2>
                  <div id="checkout-items" className="checkout-items">
                    {cartItems.map((item, idx) => (
                      <div className="checkout-item-row" key={`${item.title}-${idx}`}>
                        <span>
                          {item.title} ({item.brand || 'AutoDrive'})
                        </span>
                        <strong>{item.price || formatCurrency(item.priceValue)}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="cart-summary-row cart-summary-total">
                    <span>Total</span>
                    <strong id="checkout-total">{formatCurrency(subtotal)}</strong>
                  </div>
                  <Link className="btn btn-outline btn-block" to="/cart">
                    Back to Cart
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
