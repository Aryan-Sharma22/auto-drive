// Small form-validation helpers used by the Login and Signup pages.
// Each function returns an error message string, or '' when the value is valid.

export function validateName(name) {
  const value = String(name || '').trim();
  if (!value) return 'Full name is required.';
  if (value.length < 2) return 'Name must be at least 2 characters.';
  if (!/^[A-Za-z][A-Za-z .'-]*$/.test(value)) {
    return 'Name can only contain letters, spaces, dots, hyphens and apostrophes.';
  }
  return '';
}

export function validateEmail(email) {
  const value = String(email || '').trim();
  if (!value) return 'Email is required.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Enter a valid email address.';
  return '';
}

export function validatePhone(phone) {
  const value = String(phone || '').trim();
  if (!value) return 'Phone number is required.';
  if (!/^[+]?[0-9\s()-]+$/.test(value)) return 'Phone can only contain digits, spaces, + ( ) and -.';
  const digits = value.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return 'Phone number must have 10 to 15 digits.';
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  return '';
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return 'Please confirm your password.';
  if (password !== confirmPassword) return 'Passwords do not match.';
  return '';
}
