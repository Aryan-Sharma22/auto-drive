import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer({
  variant = 'full',
  studioEmail = 'concierge@autodrive.com',
  brandDescription = 'Premier automotive discovery for drivers who value design, performance, and confidence.',
  bottomText = '© 2026 AutoDrive Luxury Automotive. All rights reserved.',
  topLinkTo = '#top',
  topLinkLabel = 'Back to Top ↑',
  showPrivacyLink = false,
}) {
  if (variant === 'compact') {
    return (
      <footer className="footer">
        <div className="container">
          <div className="footer-bottom">
            <p>&copy; 2026 AutoDrive Luxury Automotive.</p>
            <div className="footer-bottom-links">
              <Link to="/home">Back to Home</Link>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  const handleScrollTop = (e) => {
    if (topLinkTo.startsWith('#')) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/home" className="logo">
              Auto<span>Drive</span>
            </Link>
            <p>{brandDescription}</p>
          </div>

          <div>
            <h3 className="footer-title">Showroom</h3>
            <ul className="footer-links">
              <li>
                <Link to="/cars">All Vehicles</Link>
              </li>
              <li>
                <Link to="/car-details">Porsche 911 Carrera</Link>
              </li>
              <li>
                <Link to="/rent">Luxury Rental Fleet</Link>
              </li>
              <li>
                <Link to="/purchase">Purchase &amp; Finance</Link>
              </li>
              <li>
                <Link to="/test-drive">Book Test Drive</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Account</h3>
            <ul className="footer-links">
              <li>
                <Link to="/login">Client Sign In</Link>
              </li>
              <li>
                <Link to="/signup">Create Account</Link>
              </li>
              <li>
                <Link to="/home#about">Our Story</Link>
              </li>
              <li>
                <Link to="/home#faq">FAQ &amp; Support</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Studio Location</h3>
            <div className="footer-contact-item">
              <span>📍</span>
              <span>AutoDrive Studio, Chandigarh Road, Rajpura, Punjab</span>
            </div>
            <div className="footer-contact-item">
              <span>📞</span>
              <span>+91 98765 43210</span>
            </div>
            <div className="footer-contact-item">
              <span>✉️</span>
              <span>{studioEmail}</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{bottomText}</p>
          <div className="footer-bottom-links">
            <a href={topLinkTo} onClick={handleScrollTop}>
              {topLinkLabel}
            </a>
            {showPrivacyLink && <Link to="/home#about">Privacy &amp; Terms</Link>}
          </div>
        </div>
      </div>
    </footer>
  );
}
