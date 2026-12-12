# AutoDrive — Luxury Performance Showroom (React Edition)

Converted from the static HTML5/CSS3/Vanilla JS AutoDrive web application into a **React + Vite Single Page Application (SPA)** aligned with the **Front End Engineering-II (`25CSE0203`)** syllabus, while preserving **100% of the original design, layout, CSS styling, and functionality**.

## Project Structure

```text
AutoDrive-React/
├── public/
│   └── images/               # All original vehicle & hero images
├── src/
│   ├── __tests__/            # Vitest & React Testing Library unit tests
│   ├── components/           # Reusable UI components (Navbar, Footer, CarCard, ProtectedRoute)
│   ├── context/              # Global state via Context API (Theme, Auth, Cart, Favorites)
│   ├── data/                 # Structured ES6+ showroom vehicle inventory & helpers
│   ├── hooks/                # Custom React hooks (useLocalStorage, useDebounce)
│   ├── pages/                # Route-level page components (Splash, Home, Cars, CarDetails, etc.)
│   ├── styles/               # Original stylesheets preserved verbatim + scoped splash.css
│   ├── App.jsx               # React Router v6 routes + React.lazy/Suspense code-splitting
│   └── main.jsx              # Application entry point
├── index.html
├── package.json
├── vite.config.js
└── vercel.json               # SPA rewrite rules for Vercel deployment
```

## Syllabus Alignment (`25CSE0203`)

- **Component-Based Architecture & JSX**: Modularized into reusable components (`Navbar`, `Footer`, `CarCard`, `ProtectedRoute`) and page views.
- **State & React Hooks**: Uses `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, and custom hooks (`useLocalStorage`, `useDebounce`).
- **Context API**: Centralized global state management in `ThemeContext`, `AuthContext`, `CartContext`, and `FavoritesContext` using the exact same `localStorage` / `sessionStorage` keys (`autodriveUsers`, `autodriveLoggedInEmail`, `autodriveThemePreference`).
- **React Router (`react-router-dom`)**: Client-side routing across all 13 pages (`/`, `/home`, `/cars`, `/car-details`, `/car-details/:carId`, `/rent`, `/purchase`, `/test-drive`, `/cart`, `/checkout`, `/favorites`, `/profile`, `/login`, `/signup`, and `*` 404 fallback).
- **Performance Optimization & Testing**: Route-level lazy loading (`React.lazy` + `Suspense`), `React.memo` on `CarCard`, and automated component tests via Vitest + React Testing Library.

## Getting Started

```bash
npm install
npm run dev
```

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
```


---

## Teacher-Required Concepts (where to find them)

| Concept | Where |
| --- | --- |
| `useState()` | Every page/form, e.g. `Login.jsx` (email, password, `isLoading`, `status`), `Signup.jsx` (`formData`), `Cars.jsx` (`selectedCategory`), `CarDetails.jsx` (`activeTab`) |
| `useContext()` | `useAuth()`, `useCart()`, `useFavorites()`, `useTheme()` - each calls `useContext(...)` at the bottom of its file in `src/context/` |
| `useEffect()` | `document.title` in every page, `Splash.jsx` redirect timer, `ThemeContext.jsx` (applies theme + saves it), `Login.jsx` (redirect if already logged in) |
| Promise | `login()` and `signup()` in `src/context/AuthContext.jsx` return `new Promise(...)`; `Login.jsx` / `Signup.jsx` use `async/await` with `try / catch / finally` |
| Images through an array | `src/data/carsData.js` (`CARS_DATA`, each car has an `image` path); displayed with `.map()` in `Cars.jsx`, `Home.jsx`, `CarDetails.jsx` (similar cars); gallery array `GALLERY_SLIDES` in `Home.jsx` |
| Local Storage | Users + cart + favorites in `autodriveUsers`, theme in `autodriveThemePreference`, "Keep me signed in" in `autodriveRememberedEmail` (see `AuthContext.jsx`, `ThemeContext.jsx`) |

## How Login / Signup Works

1. **Signup** - `Signup.jsx` validates every field (`src/utils/validators.js`). If valid it calls `signup()` from `AuthContext`, which returns a **Promise**. While waiting the button shows "Creating account...". The Promise **rejects** if the email already exists, and **resolves** after the new user is saved to Local Storage (`autodriveUsers`).
2. **Login** - `Login.jsx` calls `login(email, password, remember)`, which also returns a Promise. It rejects with "No account found" or "Incorrect password", otherwise resolves and the user is saved as logged in.
3. **Session** - the logged-in email is kept in `sessionStorage` (ends when the tab closes). If "Keep me signed in" is ticked it is also kept in `localStorage` so it survives closing the browser.
4. **Protected pages** - `/profile`, `/favorites` and `/checkout` are wrapped in `ProtectedRoute`; logged-out visitors go to `/login` and are sent back after signing in.
5. **Logout** - clears both storages and the context state.

## IMPORTANT - Security Limitation

This is a **frontend-only college demo**. There is no backend.
Accounts and **passwords are stored as plain text in the browser's Local Storage**.
That is **not encrypted and not secure** - anyone with access to the browser can read it.
A real website must verify passwords on a server (hashed with bcrypt/argon2) and use secure sessions or tokens.
The short delay in `login()`/`signup()` only makes the loading state visible; **no network request is made**.

## Car Images

The original six cars use the photos already in `public/images/`. The four added cars (Ferrari F8, McLaren 720S, Porsche Taycan, Bentley Continental GT) use simple illustrated placeholder images (`*.svg`). To use real photos, put the file in `public/images/` and change the `image` path of that car in `src/data/carsData.js`.
