import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import {
  validateName,
  validateEmail,
  validatePhone,
  validatePassword,
  validateConfirmPassword,
} from '../utils/validators';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    confirm_password: '',
    interest: 'test-drive',
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' }); // type: 'error' | 'success'
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    document.title = 'AutoDrive | Create Client Account';
  }, []);

  // One handler for every text input: the input's "name" attribute is the state key
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const validateForm = () => ({
    name: validateName(formData.name),
    phone: validatePhone(formData.phone),
    email: validateEmail(formData.email),
    password: validatePassword(formData.password),
    confirm_password: validateConfirmPassword(formData.password, formData.confirm_password),
    terms: formData.terms ? '' : 'You must accept the Terms of Service.',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    const errors = validateForm();
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) return;

    setIsLoading(true);
    try {
      // signup() returns a Promise - await waits for it to resolve or reject
      await signup({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        password: formData.password,
        interest: formData.interest,
      });
      setStatus({ type: 'success', message: 'Account created successfully! Redirecting...' });
      setTimeout(() => navigate('/home', { replace: true }), 1000);
    } catch (error) {
      // e.g. "An account with this email already exists."
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = (field) => `form-control${fieldErrors[field] ? ' is-invalid' : ''}`;
  const errorText = (field) =>
    fieldErrors[field] ? <span className="field-error">{fieldErrors[field]}</span> : null;

  return (
    <>
      <Navbar />

      <main>
        <section className="auth-wrapper">
          <div className="auth-bg" aria-hidden="true">
            <img src="/images/main.png" alt="" />
          </div>

          <div className="auth-card auth-card-wide">
            <div className="auth-header">
              <Link to="/home" className="logo auth-logo">
                Auto<span>Drive</span>
              </Link>
              <h1>Create Account</h1>
              <p className="auth-subtitle">
                Join AutoDrive for exclusive exotic allocations &amp; private events
              </p>
            </div>

            {status.message && (
              <div
                className={`form-alert form-alert-${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.message}{' '}
                {status.type === 'error' && status.message.includes('already exists') && (
                  <Link to="/login">Go to Login</Link>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="signup-name">Full Name *</label>
                  <input
                    type="text"
                    id="signup-name"
                    className={inputClass('name')}
                    name="name"
                    placeholder="e.g. Aryan Sharma"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errorText('name')}
                </div>

                <div className="form-group">
                  <label htmlFor="signup-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="signup-phone"
                    className={inputClass('phone')}
                    name="phone"
                    placeholder="e.g. +91 98765 43210"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                  {errorText('phone')}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="signup-email">Email Address *</label>
                <input
                  type="email"
                  id="signup-email"
                  className={inputClass('email')}
                  name="email"
                  placeholder="name@example.com"
                  autoComplete="username"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errorText('email')}
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="signup-password">Create Password *</label>
                  <div className="password-field">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="signup-password"
                      className={inputClass('password')}
                      name="password"
                      placeholder="Min. 8 characters"
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {errorText('password')}
                </div>

                <div className="form-group">
                  <label htmlFor="signup-confirm">Confirm Password *</label>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="signup-confirm"
                    className={inputClass('confirm_password')}
                    name="confirm_password"
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                  />
                  {errorText('confirm_password')}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="signup-interest">Primary Automotive Interest</label>
                <select
                  id="signup-interest"
                  className="form-control"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                >
                  <option value="test-drive">Private Test Drives &amp; Track Days</option>
                  <option value="rent">Luxury Weekend Rentals</option>
                  <option value="purchase">Vehicle Purchase &amp; Acquisition</option>
                  <option value="collector">Automotive Collection Management</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-check" htmlFor="terms-agree">
                  <input
                    type="checkbox"
                    id="terms-agree"
                    name="terms"
                    checked={formData.terms}
                    onChange={handleChange}
                  />
                  <span className="form-check-label">
                    I agree to the{' '}
                    <Link to="/home#about" className="auth-inline-link">
                      AutoDrive Terms of Service
                    </Link>{' '}
                    and confirm I am of legal driving age.
                  </span>
                </label>
                {errorText('terms')}
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
                {isLoading ? 'Creating account...' : <>Create Account &rarr;</>}
              </button>

              <div className="auth-footer-links">
                Already have an account? <Link to="/login">Sign In Here</Link>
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
