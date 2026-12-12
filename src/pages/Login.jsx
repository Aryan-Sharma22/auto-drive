import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { validateEmail } from '../utils/validators';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Where to go after login (set by ProtectedRoute) and an optional notice
  // such as "Please log in to save favorite cars."
  const redirectTo = location.state?.from?.pathname || '/home';
  const notice = location.state?.message || '';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' }); // type: 'error' | 'success'
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    document.title = 'AutoDrive | Client Sign In';
  }, []);

  // Already logged in? Skip the form (but not while the success message is showing).
  useEffect(() => {
    if (isAuthenticated && status.type !== 'success') {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, status.type, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = {
      email: validateEmail(email),
      password: password ? '' : 'Password is required.',
    };
    setFieldErrors(errors);
    setStatus({ type: '', message: '' });
    if (errors.email || errors.password) return;

    setIsLoading(true);
    try {
      // login() returns a Promise - await pauses here until it resolves or rejects
      await login(email, password, remember);
      setStatus({ type: 'success', message: 'Login successful! Redirecting...' });
      setTimeout(() => navigate(redirectTo, { replace: true }), 800);
    } catch (error) {
      // The Promise was rejected - show the error message under the form
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main>
        <section className="auth-wrapper">
          <div className="auth-bg" aria-hidden="true">
            <img src="/images/main.png" alt="" />
          </div>

          <div className="auth-card">
            <div className="auth-header">
              <Link to="/home" className="logo auth-logo">
                Auto<span>Drive</span>
              </Link>
              <h1>Welcome Back</h1>
              <p className="auth-subtitle">Sign in to access your showroom portal</p>
            </div>

            {notice && !status.message && (
              <div className="form-alert form-alert-info" role="status">
                {notice}
              </div>
            )}
            {status.message && (
              <div
                className={`form-alert form-alert-${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="login-email">Email Address</label>
                <input
                  type="email"
                  id="login-email"
                  className={`form-control${fieldErrors.email ? ' is-invalid' : ''}`}
                  name="email"
                  placeholder="name@example.com"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="login-password">Password</label>
                <div className="password-field">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="login-password"
                    className={`form-control${fieldErrors.password ? ' is-invalid' : ''}`}
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {fieldErrors.password && <span className="field-error">{fieldErrors.password}</span>}
              </div>

              <label className="form-check">
                <input
                  type="checkbox"
                  id="remember-me"
                  name="remember"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span className="form-check-label">Keep me signed in on this browser</span>
              </label>

              <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
                {isLoading ? 'Signing in...' : <>Sign In &rarr;</>}
              </button>

              <div className="auth-guest-link">
                <Link to="/home">Continue as Guest</Link>
              </div>

              <div className="auth-footer-links">
                Don&apos;t have an AutoDrive account? <Link to="/signup">Create an Account</Link>
              </div>

              <p className="auth-demo-note">
                Demo project: accounts are saved only in this browser&apos;s Local Storage, in plain
                text. This is not secure - do not use a real password.
              </p>
            </form>
          </div>
        </section>
      </main>

      <Footer variant="full" topLinkTo="/home" topLinkLabel="Home" />
    </>
  );
}
