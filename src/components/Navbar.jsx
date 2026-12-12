import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar({ activeOverride = '' }) {
  const { isLight, toggleTheme } = useTheme();
  const { currentUser, isAuthenticated, logout } = useAuth();
  const { cartCount } = useCart();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const accountRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate('/login');
  };

  const displayName = currentUser
    ? String(currentUser.name || currentUser.email || 'User').trim()
    : 'User';
  const initialLetter = displayName.charAt(0).toUpperCase() || 'U';
  const profilePicture =
    currentUser && typeof currentUser.profilePicture === 'string' && currentUser.profilePicture.trim()
      ? currentUser.profilePicture.trim()
      : '';

  const isCollectionActive =
    activeOverride === 'cars' ||
    location.pathname === '/cars' ||
    location.pathname.startsWith('/car-details');

  return (
    <>
      <input
        type="checkbox"
        id="theme-toggle"
        className="theme-checkbox"
        checked={isLight}
        onChange={toggleTheme}
        aria-label="Toggle light and dark color themes"
      />

      <header className="navbar" id="navbar">
        <nav className="nav-container" aria-label="Main Navigation">
          <Link to="/home" className="logo" aria-label="AutoDrive Home">
            Auto<span>Drive</span>
          </Link>

          <input
            type="checkbox"
            id="menu-toggle"
            className="nav-checkbox"
            checked={menuOpen}
            onChange={(e) => setMenuOpen(e.target.checked)}
            aria-label="Toggle mobile menu drawer"
          />

          <ul className="nav-menu">
            <li>
              <NavLink
                to="/home"
                className={({ isActive }) => (isActive && location.hash !== '#about' ? 'active' : '')}
              >
                Home
              </NavLink>
            </li>
            <li>
              <Link
                to="/home#about"
                className={location.pathname === '/home' && location.hash === '#about' ? 'active' : ''}
              >
                About
              </Link>
            </li>
            <li>
              <Link to="/cars" className={isCollectionActive ? 'active' : ''}>
                Collection
              </Link>
            </li>
            <li>
              <NavLink to="/rent" className={({ isActive }) => (isActive ? 'active' : '')}>
                Rent
              </NavLink>
            </li>
            <li>
              <NavLink to="/purchase" className={({ isActive }) => (isActive ? 'active' : '')}>
                Purchase
              </NavLink>
            </li>
            <li>
              <NavLink to="/test-drive" className={({ isActive }) => (isActive ? 'active' : '')}>
                Test Drive
              </NavLink>
            </li>
          </ul>

          <div className="nav-controls">
            <Link className="navbar-cart-link" to="/cart" aria-label="Shopping cart">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="cart-count" data-cart-count hidden={cartCount <= 0}>
                {cartCount}
              </span>
            </Link>

            <div className="nav-auth">
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="btn-auth-link" id="nav-login">
                    Login
                  </Link>
                  <Link to="/signup" className="btn-auth-cta" id="nav-signup">
                    Sign Up
                  </Link>
                </>
              ) : (
                <div id="nav-account" ref={accountRef}>
                  <button
                    id="account-btn"
                    type="button"
                    aria-label="Open account menu"
                    aria-expanded={dropdownOpen}
                    onClick={(e) => {
                      e.stopPropagation();
                      setDropdownOpen((prev) => !prev);
                    }}
                  >
                    {profilePicture ? (
                      <img src={profilePicture} alt={displayName} />
                    ) : (
                      <span id="account-initial">{initialLetter}</span>
                    )}
                  </button>

                  {dropdownOpen && (
                    <div id="account-dropdown">
                      <p id="account-name">{displayName}</p>
                      <Link
                        to="/profile"
                        aria-current={location.pathname === '/profile' ? 'page' : undefined}
                      >
                        View Profile
                      </Link>
                      <Link to="/profile#change-profile">Change Profile</Link>
                      <Link to="/favorites">Favorite Cars</Link>
                      <button id="logout-btn" type="button" onClick={handleLogout}>
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <label
              htmlFor="theme-toggle"
              className="theme-toggle-label"
              title="Switch Theme (Dark / Light)"
            >
              <span className="toggle-pill">
                <span className="icon">🌙</span>
                <span className="icon">☀️</span>
                <span className="thumb"></span>
              </span>
            </label>

            <label htmlFor="menu-toggle" className="nav-toggle-label" aria-label="Open Navigation Menu">
              <span></span>
              <span></span>
              <span></span>
            </label>
          </div>
        </nav>
      </header>
    </>
  );
}
