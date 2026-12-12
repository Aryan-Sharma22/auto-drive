# AutoDrive - Viva Notes

## 15+ likely viva questions (with short answers from THIS code)

1. **What is `useState` and where do you use it?** Hook that stores a value that re-renders the component when changed. `Login.jsx`: `email`, `password`, `isLoading`, `status`. `Cars.jsx`: `selectedCategory`.
2. **Why do you use `useState` for `isLoading`?** To disable the button and show "Signing in..." while the Promise is pending.
3. **What does `useEffect` do? Explain the dependency array.** Runs side effects after render. `[]` = once on mount; `[theme]` in `ThemeContext` = runs when theme changes. Used for `document.title`, saving theme, and the Splash timer (with cleanup `clearTimeout`).
4. **What is the cleanup function in `Splash.jsx`?** `return () => clearTimeout(timer)` - stops the timer if the component unmounts.
5. **What is Context API and why not props?** Shares data without prop drilling. `AuthContext` gives `currentUser`, `login`, `signup`, `logout` to Navbar, Cart, Profile etc.
6. **How does `useContext` work in your project?** `useAuth()` is a custom hook that calls `useContext(AuthContext)`; the component must be inside `<AuthProvider>` (see `App.jsx`).
7. **Order of providers in `App.jsx`?** Theme > Auth > Cart > Favorites. Cart and Favorites call `useAuth()`, so Auth must be above them.
8. **What is a Promise? What are its states?** An object for a future result: pending, fulfilled (resolve), rejected (reject).
9. **Where is the Promise in your project?** `login()` and `signup()` in `AuthContext.jsx` return `new Promise((resolve, reject) => ...)`.
10. **Explain `async/await` in `handleSubmit`.** `await login(...)` pauses the function until the Promise settles. On success the next line runs; on rejection control jumps to `catch`. `finally` always runs (turns loading off).
11. **What is the `setTimeout` inside the Promise for?** Only to simulate a short processing time so the loading state is visible. There is no server or network call.
12. **`.then()/.catch()` vs `async/await`?** Same thing, `async/await` just reads like normal code. Equivalent: `login().then(...).catch(...).finally(...)`.
13. **How is Local Storage used?** Users (`autodriveUsers`), theme preference and remember-me email. It stores strings, so we use `JSON.stringify` / `JSON.parse`.
14. **Local Storage vs Session Storage?** Local stays after the browser closes; session ends with the tab. Login uses session by default and local if "Keep me signed in" is ticked.
15. **Is storing passwords in Local Storage secure?** No. They are plain text; this is a demo only. A real app needs a backend with hashed passwords.
16. **How do you show images from an array?** `CARS_DATA` holds each car's `image` path; `CARS_DATA.map(car => <CarCard key={car.id} car={car} />)`.
17. **Why is `key` needed in `.map()`?** Lets React track which item changed; we use the unique `car.id`.
18. **How does one component show every car's details?** Route `/car-details/:carId`; `useParams()` gets the id; `getCarById(carId)` finds the car in the array.
19. **What happens for an invalid id?** `getCarById` returns `undefined`, so the page shows a "Vehicle Not Found" message instead of a fallback car.
20. **What is `ProtectedRoute`?** A wrapper that checks `isAuthenticated`; if false it uses `<Navigate to="/login" />` and remembers the page in `state.from`.
21. **Controlled components?** Inputs whose `value` comes from state and `onChange` updates it (all forms).
22. **Why `React.memo` on `CarCard` and `useMemo` in `Cars.jsx`?** To avoid re-rendering / recalculating the filtered list unless needed.
