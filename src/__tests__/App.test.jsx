import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';
import { CARS_DATA, getCarById } from '../data/carsData';
import {
  validateName,
  validateEmail,
  validatePhone,
  validatePassword,
  validateConfirmPassword,
} from '../utils/validators';

const goTo = (path) => window.history.pushState({}, '', path);

describe('AutoDrive React Application', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    goTo('/home');
  });

  it('renders the Home showroom page without changing content', async () => {
    render(<App />);
    expect(await screen.findByText(/Experience\./i)).toBeInTheDocument();
    expect(screen.getByText(/Featured Fleet/i)).toBeInTheDocument();
    expect(screen.getByText(/Porsche 911 Carrera/i)).toBeInTheDocument();
  });

  it('toggles between dark and light themes and persists preference', async () => {
    render(<App />);
    const checkbox = await screen.findByLabelText(/Toggle light and dark color themes/i);
    expect(checkbox.checked).toBe(false);

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
    expect(window.localStorage.getItem('autodriveThemePreference')).toBe('light');
  });
});

describe('Car data array', () => {
  it('has 10 cars with unique ids and the fields the details page needs', () => {
    expect(CARS_DATA).toHaveLength(10);
    expect(new Set(CARS_DATA.map((car) => car.id)).size).toBe(CARS_DATA.length);
    CARS_DATA.forEach((car) => {
      ['title', 'brand', 'price', 'image', 'powertrain', 'horsepower', 'fuelType', 'topSpeed',
        'zeroToSixty', 'drivetrain', 'transmission', 'description'].forEach((field) => {
        expect(car[field], `${car.id} is missing ${field}`).toBeTruthy();
      });
      expect(car.detailsUrl).toBe(`/car-details/${car.id}`);
    });
  });

  it('returns undefined for an unknown car id', () => {
    expect(getCarById('does-not-exist')).toBeUndefined();
    expect(getCarById('ferrari-f8').title).toBe('Ferrari F8 Tributo');
  });
});

describe('Form validators', () => {
  it('validates each field', () => {
    expect(validateName('A')).not.toBe('');
    expect(validateName('Aryan Sharma')).toBe('');
    expect(validateEmail('not-an-email')).not.toBe('');
    expect(validateEmail('aryan@example.com')).toBe('');
    expect(validatePhone('12345')).not.toBe('');
    expect(validatePhone('+91 98765 43210')).toBe('');
    expect(validatePassword('short')).not.toBe('');
    expect(validatePassword('longenough1')).toBe('');
    expect(validateConfirmPassword('abc12345', 'different')).not.toBe('');
    expect(validateConfirmPassword('abc12345', 'abc12345')).toBe('');
  });
});

describe('Vehicle details page', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it('shows the matching car for a valid id', async () => {
    goTo('/car-details/ferrari-f8');
    render(<App />);
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ferrari F8 Tributo' })
    ).toBeInTheDocument();
  });

  it('shows a Not Found message (not the Porsche) for an invalid id', async () => {
    goTo('/car-details/not-a-real-car');
    render(<App />);
    expect(await screen.findByText(/find that car/i)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 1, name: /Porsche 911/i })).not.toBeInTheDocument();
  });
});

describe('Signup and login (Promise based)', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  const fillSignup = (email) => {
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Aryan Sharma' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '+91 98765 43210' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: email } });
    fireEvent.change(screen.getByLabelText(/Create Password/i), { target: { value: 'password123' } });
    fireEvent.change(screen.getByLabelText(/Confirm Password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByLabelText(/I agree to the/i));
    fireEvent.click(screen.getByRole('button', { name: /Create Account/i }));
  };

  it('shows inline validation errors and does not register an invalid form', async () => {
    goTo('/signup');
    render(<App />);
    fireEvent.click(await screen.findByRole('button', { name: /Create Account/i }));
    expect(await screen.findByText(/Full name is required/i)).toBeInTheDocument();
    expect(window.localStorage.getItem('autodriveUsers')).toBeNull();
  });

  it('registers a new user and saves it in Local Storage', async () => {
    goTo('/signup');
    render(<App />);
    await screen.findByRole('button', { name: /Create Account/i });
    fillSignup('aryan@example.com');
    expect(await screen.findByText(/Account created successfully/i, {}, { timeout: 3000 })).toBeInTheDocument();
    const users = JSON.parse(window.localStorage.getItem('autodriveUsers'));
    expect(users).toHaveLength(1);
    expect(users[0].email).toBe('aryan@example.com');
  });

  it('blocks registration with an already-registered email', async () => {
    window.localStorage.setItem(
      'autodriveUsers',
      JSON.stringify([{ name: 'Old User', email: 'aryan@example.com', password: 'password123', phone: '9876543210' }])
    );
    goTo('/signup');
    render(<App />);
    await screen.findByRole('button', { name: /Create Account/i });
    fillSignup('aryan@example.com');
    expect(await screen.findByText(/already exists/i, {}, { timeout: 3000 })).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('autodriveUsers'))).toHaveLength(1);
  });

  it('shows an error for a wrong password and succeeds with the right one', async () => {
    window.localStorage.setItem(
      'autodriveUsers',
      JSON.stringify([{ name: 'Aryan', email: 'aryan@example.com', password: 'password123', phone: '9876543210' }])
    );
    goTo('/login');
    render(<App />);
    const emailInput = await screen.findByLabelText(/Email Address/i);
    fireEvent.change(emailInput, { target: { value: 'aryan@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Password/i), { target: { value: 'wrong-password' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(await screen.findByText(/Incorrect password/i, {}, { timeout: 3000 })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Password/i), { target: { value: 'password123' } });
    fireEvent.click(screen.getByRole('button', { name: /Sign In/i }));
    expect(await screen.findByText(/Login successful/i, {}, { timeout: 3000 })).toBeInTheDocument();
    expect(window.sessionStorage.getItem('autodriveLoggedInEmail')).toBe('aryan@example.com');
  });
});
