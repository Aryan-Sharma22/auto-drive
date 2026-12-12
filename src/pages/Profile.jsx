import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { INTEREST_LABELS } from '../data/carsData';

const MAX_PICTURE_BYTES = 512 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function getUserInitial(user) {
  const name = String(user?.name || '').trim();
  if (name) return name.charAt(0).toUpperCase();
  const email = String(user?.email || '').trim();
  if (email) return email.charAt(0).toUpperCase();
  return '?';
}

export default function Profile() {
  const { currentUser, isAuthenticated, logout, updateCurrentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Picture upload state
  const [pictureMenuOpen, setPictureMenuOpen] = useState(false);
  const [pendingPictureDataUrl, setPendingPictureDataUrl] = useState('');
  const [pictureFeedback, setPictureFeedback] = useState({ message: '', isError: false });
  const fileInputRef = useRef(null);
  const avatarMenuWrapRef = useRef(null);

  // Edit profile state
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    address: '',
  });
  const [editError, setEditError] = useState('');
  const [profileFeedback, setProfileFeedback] = useState('');

  // Change password state
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    next: false,
    confirm: false,
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState('');

  useEffect(() => {
    document.title = 'AutoDrive | My Profile';
    document.body.classList.add('profile-page');
    return () => {
      document.body.classList.remove('profile-page');
    };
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
    if (isAuthenticated && location.hash === '#change-profile') {
      openEditForm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, location.hash]);

  useEffect(() => {
    const handleDocClick = (event) => {
      if (avatarMenuWrapRef.current && !avatarMenuWrapRef.current.contains(event.target)) {
        setPictureMenuOpen(false);
      }
    };
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        setPictureMenuOpen(false);
      }
    };
    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const openEditForm = () => {
    if (!currentUser) return;
    setEditForm({
      name: currentUser.name || '',
      email: currentUser.email || '',
      phone: currentUser.phone || '',
      city: currentUser.city || '',
      address: currentUser.address || '',
    });
    setEditError('');
    setProfileFeedback('');
    setPasswordOpen(false);
    setEditOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setEditError('');

    const trimmedName = editForm.name.trim();
    const trimmedPhone = editForm.phone.trim();
    const trimmedCity = editForm.city.trim();
    const trimmedAddress = editForm.address.trim();

    if (!trimmedName) {
      setEditError('Please enter your full name.');
      return;
    }
    if (!trimmedPhone) {
      setEditError('Please enter your phone number.');
      return;
    }

    const ok = updateCurrentUser({
      name: trimmedName,
      phone: trimmedPhone,
      city: trimmedCity,
      address: trimmedAddress,
    });

    if (!ok) {
      setEditError('Your signed-in account could not be found. Please sign in again.');
      return;
    }

    setEditOpen(false);
    setProfileFeedback('Your profile details have been updated.');
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordError('');

    const { currentPassword, newPassword, confirmNewPassword } = passwordForm;

    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (String(currentUser?.password || '') !== currentPassword) {
      setPasswordError('Your current password is incorrect.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword === currentPassword) {
      setPasswordError('New password must be different from your current password.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    const ok = updateCurrentUser({ password: newPassword });
    if (!ok) {
      setPasswordError('Your signed-in account could not be found. Please sign in again.');
      return;
    }

    setPasswordForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    setPasswordOpen(false);
    setPasswordFeedback('Your password has been updated.');
  };

  const handlePictureFileChange = (e) => {
    setPictureFeedback({ message: '', isError: false });
    const file = e.target.files && e.target.files[0];
    if (!file) {
      setPendingPictureDataUrl('');
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setPictureFeedback({
        message: 'Please choose a JPG, PNG, or WebP image file.',
        isError: true,
      });
      e.target.value = '';
      setPendingPictureDataUrl('');
      return;
    }

    if (file.size > MAX_PICTURE_BYTES) {
      setPictureFeedback({
        message: 'Please choose an image smaller than 512 KB.',
        isError: true,
      });
      e.target.value = '';
      setPendingPictureDataUrl('');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result.startsWith('data:image/')) {
        setPictureFeedback({
          message: 'The selected file could not be loaded as an image.',
          isError: true,
        });
        setPendingPictureDataUrl('');
        return;
      }
      setPendingPictureDataUrl(result);
    };
    reader.onerror = () => {
      setPictureFeedback({
        message: 'The selected image could not be read. Please try another file.',
        isError: true,
      });
      setPendingPictureDataUrl('');
    };
    reader.readAsDataURL(file);
  };

  const handleSavePicture = () => {
    if (!pendingPictureDataUrl || !pendingPictureDataUrl.startsWith('data:image/')) {
      setPictureFeedback({
        message: 'Choose an image before saving your profile picture.',
        isError: true,
      });
      return;
    }

    const ok = updateCurrentUser({ profilePicture: pendingPictureDataUrl });
    if (!ok) {
      setPictureFeedback({
        message: 'Your signed-in account could not be found. Please sign in again.',
        isError: true,
      });
      return;
    }

    setPendingPictureDataUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setPictureFeedback({ message: 'Your profile picture has been updated.', isError: false });
  };

  const handleCancelPicture = () => {
    setPendingPictureDataUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setPictureFeedback({ message: '', isError: false });
  };

  const handleRemovePicture = () => {
    setPictureMenuOpen(false);
    const ok = updateCurrentUser((user) => {
      const copy = { ...user };
      delete copy.profilePicture;
      return copy;
    });

    if (!ok) {
      setPictureFeedback({
        message: 'Your signed-in account could not be found. Please sign in again.',
        isError: true,
      });
      return;
    }

    setPendingPictureDataUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setPictureFeedback({ message: 'Your profile picture has been removed.', isError: false });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const savedPicture =
    currentUser &&
    typeof currentUser.profilePicture === 'string' &&
    currentUser.profilePicture.trim()
      ? currentUser.profilePicture.trim()
      : '';

  const interestValue = currentUser?.interest
    ? INTEREST_LABELS[currentUser.interest] || currentUser.interest
    : '';

  return (
    <>
      <Navbar />

      <main className="profile-main">
        <section className="profile-hero" aria-labelledby="profile-page-title">
          <div className="profile-container">
            <p className="profile-eyebrow">AUTODRIVE ACCOUNT</p>
            <h1 id="profile-page-title">My Profile</h1>
            <p className="profile-lead">Your account details, all in one place.</p>

            {!isAuthenticated ? (
              <div id="profile-state" className="profile-state" role="status" aria-live="polite">
                <p id="profile-state-message">
                  You are not signed in. Redirecting you to sign in…
                </p>
                <Link className="profile-text-link" to="/login">
                  Go to sign in
                </Link>
              </div>
            ) : (
              <div id="profile-content">
                <section className="profile-identity-card" aria-label="Profile identity">
                  <div className="profile-avatar-menu-wrap" ref={avatarMenuWrapRef}>
                    <button
                      id="profile-avatar"
                      className={`profile-avatar${savedPicture ? ' has-picture' : ''}`}
                      type="button"
                      aria-label="Open profile picture options"
                      aria-expanded={pictureMenuOpen}
                      aria-controls="profile-picture-menu"
                      title="Profile picture options"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPictureMenuOpen((prev) => !prev);
                      }}
                    >
                      {savedPicture ? (
                        <img
                          className="profile-avatar-image"
                          src={savedPicture}
                          alt={`Profile picture for ${currentUser.name || currentUser.email || 'user'}`}
                        />
                      ) : (
                        getUserInitial(currentUser)
                      )}
                    </button>

                    {pictureMenuOpen && (
                      <div id="profile-picture-menu" className="profile-avatar-menu">
                        <button
                          id="profile-picture-choose"
                          type="button"
                          onClick={() => {
                            setPictureMenuOpen(false);
                            if (fileInputRef.current) fileInputRef.current.click();
                          }}
                        >
                          Choose profile picture
                        </button>
                        {savedPicture && (
                          <button
                            id="profile-picture-remove"
                            type="button"
                            onClick={handleRemovePicture}
                          >
                            Remove profile picture
                          </button>
                        )}
                      </div>
                    )}

                    <input
                      ref={fileInputRef}
                      id="profile-picture-input"
                      className="profile-picture-input"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePictureFileChange}
                    />
                  </div>

                  <div className="profile-identity-copy">
                    <p className="profile-label">ACCOUNT HOLDER</p>
                    <h2 id="profile-name">{currentUser.name || 'Name not available'}</h2>
                    <p id="profile-email" className="profile-identity-email">
                      {currentUser.email || ''}
                    </p>
                  </div>
                  <span id="profile-status-label" className="profile-status-label">
                    Registered User
                  </span>
                </section>

                {pendingPictureDataUrl && (
                  <div id="profile-picture-editor" className="profile-picture-editor">
                    <div
                      id="profile-picture-preview-wrap"
                      className="profile-picture-preview-wrap"
                    >
                      <img
                        id="profile-picture-preview"
                        className="profile-picture-preview"
                        src={pendingPictureDataUrl}
                        alt="Preview of selected profile picture"
                      />
                      <span>Preview selected picture</span>
                    </div>
                    <div className="profile-picture-actions">
                      <button
                        id="profile-picture-save"
                        className="profile-button profile-button-primary"
                        type="button"
                        onClick={handleSavePicture}
                      >
                        Save Picture
                      </button>
                      <button
                        id="profile-picture-cancel"
                        className="profile-button profile-button-secondary"
                        type="button"
                        onClick={handleCancelPicture}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {pictureFeedback.message && (
                  <p
                    id="profile-picture-feedback"
                    className={`profile-feedback profile-picture-feedback${
                      pictureFeedback.isError ? ' is-error' : ''
                    }`}
                    role="status"
                    aria-live="polite"
                  >
                    {pictureFeedback.message}
                  </p>
                )}

                <div className="profile-card-grid">
                  <section className="profile-card" aria-labelledby="personal-info-heading">
                    <div className="profile-card-heading">
                      <p className="profile-label">YOUR DETAILS</p>
                      <h2 id="personal-info-heading">Personal information</h2>
                    </div>

                    <dl id="profile-details" className="profile-details">
                      <div className="profile-detail-row">
                        <dt>Full name</dt>
                        <dd>{currentUser.name || 'Not provided'}</dd>
                      </div>
                      <div className="profile-detail-row">
                        <dt>Email address</dt>
                        <dd>{currentUser.email || 'Not provided'}</dd>
                      </div>
                      <div className="profile-detail-row">
                        <dt>Phone number</dt>
                        <dd>{currentUser.phone || 'Not provided'}</dd>
                      </div>
                      <div className="profile-detail-row">
                        <dt>City</dt>
                        <dd>{currentUser.city || 'Not provided'}</dd>
                      </div>
                      <div className="profile-detail-row">
                        <dt>Address</dt>
                        <dd>{currentUser.address || 'Not provided'}</dd>
                      </div>
                      {interestValue && (
                        <div className="profile-detail-row">
                          <dt>Automotive interest</dt>
                          <dd>{interestValue}</dd>
                        </div>
                      )}
                    </dl>

                    {!editOpen && (
                      <button
                        id="profile-edit-toggle"
                        className="profile-button profile-button-secondary"
                        type="button"
                        onClick={openEditForm}
                      >
                        Edit Profile
                      </button>
                    )}

                    {profileFeedback && (
                      <p
                        id="profile-feedback"
                        className="profile-feedback"
                        role="status"
                        aria-live="polite"
                      >
                        {profileFeedback}
                      </p>
                    )}

                    {editOpen && (
                      <form
                        id="profile-edit-form"
                        className="profile-edit-form"
                        onSubmit={handleEditSubmit}
                      >
                        <h3>Edit your details</h3>
                        <p className="profile-form-note">
                          Your email address is used to identify this account and cannot be changed here.
                        </p>

                        <div className="profile-form-field">
                          <label htmlFor="edit-profile-name">
                            Full name <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="edit-profile-name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            maxLength={100}
                            required
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, name: e.target.value }))
                            }
                          />
                        </div>

                        <div className="profile-form-field">
                          <label htmlFor="edit-profile-email">Email address</label>
                          <input
                            id="edit-profile-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            readOnly
                            value={editForm.email}
                          />
                        </div>

                        <div className="profile-form-field">
                          <label htmlFor="edit-profile-phone">
                            Phone number <span aria-hidden="true">*</span>
                          </label>
                          <input
                            id="edit-profile-phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            maxLength={30}
                            required
                            value={editForm.phone}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, phone: e.target.value }))
                            }
                          />
                        </div>

                        <div className="profile-form-field">
                          <label htmlFor="edit-profile-city">
                            City <span className="profile-optional">(optional)</span>
                          </label>
                          <input
                            id="edit-profile-city"
                            name="city"
                            type="text"
                            autoComplete="address-level2"
                            maxLength={100}
                            value={editForm.city}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, city: e.target.value }))
                            }
                          />
                        </div>

                        <div className="profile-form-field">
                          <label htmlFor="edit-profile-address">
                            Address <span className="profile-optional">(optional)</span>
                          </label>
                          <textarea
                            id="edit-profile-address"
                            name="address"
                            autoComplete="street-address"
                            rows="3"
                            maxLength={250}
                            value={editForm.address}
                            onChange={(e) =>
                              setEditForm((prev) => ({ ...prev, address: e.target.value }))
                            }
                          ></textarea>
                        </div>

                        {editError && (
                          <p
                            id="profile-form-message"
                            className="profile-form-message"
                            role="alert"
                            aria-live="assertive"
                          >
                            {editError}
                          </p>
                        )}

                        <div className="profile-form-actions">
                          <button
                            className="profile-button profile-button-primary"
                            type="submit"
                          >
                            Save Changes
                          </button>
                          <button
                            id="profile-edit-cancel"
                            className="profile-button profile-button-secondary"
                            type="button"
                            onClick={() => {
                              setEditOpen(false);
                              setEditError('');
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}

                    {!passwordOpen && (
                      <button
                        id="change-password-toggle"
                        className="profile-button profile-button-secondary profile-password-toggle"
                        type="button"
                        onClick={() => {
                          setPasswordError('');
                          setPasswordFeedback('');
                          setEditOpen(false);
                          setPasswordOpen(true);
                        }}
                      >
                        Change Password
                      </button>
                    )}

                    {passwordFeedback && (
                      <p
                        id="password-feedback"
                        className="profile-feedback"
                        role="status"
                        aria-live="polite"
                      >
                        {passwordFeedback}
                      </p>
                    )}

                    {passwordOpen && (
                      <form
                        id="change-password-form"
                        className="profile-edit-form profile-password-form"
                        onSubmit={handlePasswordSubmit}
                      >
                        <h3>Change your password</h3>
                        <p className="profile-form-note">
                          Use at least 8 characters for your new password.
                        </p>

                        <div className="profile-form-field">
                          <label htmlFor="current-password">Current password</label>
                          <div className="password-input-wrap">
                            <input
                              id="current-password"
                              name="currentPassword"
                              type={showPasswords.current ? 'text' : 'password'}
                              autoComplete="current-password"
                              required
                              value={passwordForm.currentPassword}
                              onChange={(e) =>
                                setPasswordForm((prev) => ({
                                  ...prev,
                                  currentPassword: e.target.value,
                                }))
                              }
                            />
                            <button
                              className="password-visibility-toggle"
                              type="button"
                              aria-label={
                                showPasswords.current
                                  ? 'Hide current password'
                                  : 'Show current password'
                              }
                              aria-pressed={showPasswords.current}
                              onClick={() =>
                                setShowPasswords((prev) => ({
                                  ...prev,
                                  current: !prev.current,
                                }))
                              }
                            >
                              {showPasswords.current ? 'Hide' : 'Show'}
                            </button>
                          </div>
                        </div>

                        <div className="profile-form-field">
                          <label htmlFor="new-password">New password</label>
                          <div className="password-input-wrap">
                            <input
                              id="new-password"
                              name="newPassword"
                              type={showPasswords.next ? 'text' : 'password'}
                              autoComplete="new-password"
                              minLength={8}
                              required
                              value={passwordForm.newPassword}
                              onChange={(e) =>
                                setPasswordForm((prev) => ({
                                  ...prev,
                                  newPassword: e.target.value,
                                }))
                              }
                            />
                            <button
                              className="password-visibility-toggle"
                              type="button"
                              aria-label={
                                showPasswords.next ? 'Hide new password' : 'Show new password'
                              }
                              aria-pressed={showPasswords.next}
                              onClick={() =>
                                setShowPasswords((prev) => ({ ...prev, next: !prev.next }))
                              }
                            >
                              {showPasswords.next ? 'Hide' : 'Show'}
                            </button>
                          </div>
                        </div>

                        <div className="profile-form-field">
                          <label htmlFor="confirm-new-password">Confirm new password</label>
                          <div className="password-input-wrap">
                            <input
                              id="confirm-new-password"
                              name="confirmNewPassword"
                              type={showPasswords.confirm ? 'text' : 'password'}
                              autoComplete="new-password"
                              minLength={8}
                              required
                              value={passwordForm.confirmNewPassword}
                              onChange={(e) =>
                                setPasswordForm((prev) => ({
                                  ...prev,
                                  confirmNewPassword: e.target.value,
                                }))
                              }
                            />
                            <button
                              className="password-visibility-toggle"
                              type="button"
                              aria-label={
                                showPasswords.confirm
                                  ? 'Hide confirmation password'
                                  : 'Show confirmation password'
                              }
                              aria-pressed={showPasswords.confirm}
                              onClick={() =>
                                setShowPasswords((prev) => ({
                                  ...prev,
                                  confirm: !prev.confirm,
                                }))
                              }
                            >
                              {showPasswords.confirm ? 'Hide' : 'Show'}
                            </button>
                          </div>
                        </div>

                        {passwordError && (
                          <p
                            id="password-form-message"
                            className="profile-form-message"
                            role="alert"
                            aria-live="assertive"
                          >
                            {passwordError}
                          </p>
                        )}

                        <div className="profile-form-actions">
                          <button
                            className="profile-button profile-button-primary"
                            type="submit"
                          >
                            Save New Password
                          </button>
                          <button
                            id="change-password-cancel"
                            className="profile-button profile-button-secondary"
                            type="button"
                            onClick={() => {
                              setPasswordOpen(false);
                              setPasswordError('');
                              setPasswordForm({
                                currentPassword: '',
                                newPassword: '',
                                confirmNewPassword: '',
                              });
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    )}
                  </section>

                  <aside
                    className="profile-card profile-summary-card"
                    aria-labelledby="account-summary-heading"
                  >
                    <p className="profile-label">ACCOUNT OVERVIEW</p>
                    <h2 id="account-summary-heading">Your AutoDrive account</h2>
                    <p className="profile-summary-copy">
                      This profile shows the information saved with your registered account in this browser.
                    </p>
                    <div className="profile-summary-status">
                      <span className="profile-status-dot" aria-hidden="true"></span>
                      <span>Registered user</span>
                    </div>
                    <nav className="profile-actions" aria-label="Profile actions">
                      <Link className="profile-button profile-button-primary" to="/home">
                        Back to Home
                      </Link>
                      <button
                        id="profile-logout"
                        className="profile-button profile-button-secondary"
                        type="button"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </nav>
                  </aside>
                </div>

                <p className="profile-demo-note">
                  <strong>Demo account notice:</strong> Browser storage is accessible to JavaScript on this site and can be changed with developer tools. This page does not provide secure authentication. Passwords are not shown here. A production service needs server-side session or token validation, authorization, and secure password handling.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer variant="compact" />
    </>
  );
}
