import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFound() {
  useEffect(() => {
    document.title = 'AutoDrive | Page Not Found';
  }, []);

  return (
    <>
      <Navbar />

      <main className="cart-main">
        <section className="cart-section">
          <div className="container">
            <div className="cart-state-card">
              <p className="profile-eyebrow">404 — ROUTE NOT FOUND</p>
              <h1>Showroom Page Not Found</h1>
              <p>The page you requested does not exist or may have been moved.</p>
              <div className="cart-state-actions">
                <Link className="btn btn-primary" to="/home">
                  Back to Home
                </Link>
                <Link className="btn btn-outline" to="/cars">
                  Explore Collection
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="compact" />
    </>
  );
}
