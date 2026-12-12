import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const USERS_KEY = 'autodriveUsers';
export const LOGGED_IN_EMAIL_KEY = 'autodriveLoggedInEmail';
// "Remember me" keeps the logged-in email in localStorage so the user stays
// logged in after closing the browser. Without it, sessionStorage is used
// and the login ends when the tab is closed.
export const REMEMBER_KEY = 'autodriveRememberedEmail';

// Small pause so the "Signing in..." loading state is visible. It only simulates
// processing time - there is NO server or network request in this project.
const PROCESSING_DELAY_MS = 700;

const AuthContext = createContext(null);

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function getUsersFromStorage() {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUsersToStorage(users) {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Reads who is logged in: first the session (current tab), then "remember me".
function readSavedLogin() {
  try {
    return normalizeEmail(
      window.sessionStorage.getItem(LOGGED_IN_EMAIL_KEY) ||
        window.localStorage.getItem(REMEMBER_KEY)
    );
  } catch {
    return '';
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => getUsersFromStorage());
  const [loggedInEmail, setLoggedInEmail] = useState(() => readSavedLogin());

  const currentUser = loggedInEmail
    ? users.find((user) => normalizeEmail(user.email) === loggedInEmail) || null
    : null;

  const refreshUsers = useCallback(() => {
    setUsers(getUsersFromStorage());
    setLoggedInEmail(readSavedLogin());
  }, []);

  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === USERS_KEY) {
        setUsers(getUsersFromStorage());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const updateUsers = useCallback((updater) => {
    const latest = getUsersFromStorage();
    const next = typeof updater === 'function' ? updater(latest) : updater;
    saveUsersToStorage(next);
    setUsers(next);
    return next;
  }, []);

  // Both login() and signup() return a Promise.
  //  - resolve(user)  -> success
  //  - reject(Error)  -> failure, the message is shown inline on the form
  // The pages call them with async/await inside try / catch / finally.

  const saveLogin = (email, remember) => {
    try {
      window.sessionStorage.setItem(LOGGED_IN_EMAIL_KEY, email);
      if (remember) {
        window.localStorage.setItem(REMEMBER_KEY, email);
      } else {
        window.localStorage.removeItem(REMEMBER_KEY);
      }
    } catch {
      // Storage can be blocked in private mode - the in-memory state still works
    }
    setLoggedInEmail(email);
  };

  const login = useCallback((email, password, remember = false) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const normalized = normalizeEmail(email);
        const allUsers = getUsersFromStorage();
        const emailExists = allUsers.some((user) => normalizeEmail(user.email) === normalized);
        const foundUser = allUsers.find(
          (user) => normalizeEmail(user.email) === normalized && user.password === password
        );

        if (!foundUser) {
          reject(
            new Error(
              emailExists
                ? 'Incorrect password. Please try again.'
                : 'No account found with this email. Please sign up first.'
            )
          );
          return;
        }

        saveLogin(normalized, remember);
        setUsers(allUsers);
        resolve(foundUser);
      }, PROCESSING_DELAY_MS);
    });
  }, []);

  const signup = useCallback(({ name, phone, email, password, interest }) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const normalized = normalizeEmail(email);
        const allUsers = getUsersFromStorage();

        if (allUsers.some((user) => normalizeEmail(user.email) === normalized)) {
          reject(new Error('An account with this email already exists. Please log in instead.'));
          return;
        }

        // NOTE: the password is stored as plain text in localStorage. This is a
        // frontend-only college demo - it is NOT secure or production-safe.
        const newUser = {
          name: String(name || '').trim(),
          phone: String(phone || '').trim(),
          email: normalized,
          password,
          interest: interest || '',
        };

        const nextUsers = [...allUsers, newUser];
        try {
          saveUsersToStorage(nextUsers);
        } catch {
          reject(new Error('Could not save your account. Browser storage may be blocked.'));
          return;
        }
        saveLogin(normalized, false);
        setUsers(nextUsers);
        resolve(newUser);
      }, PROCESSING_DELAY_MS);
    });
  }, []);

  const logout = useCallback(() => {
    try {
      window.sessionStorage.removeItem(LOGGED_IN_EMAIL_KEY);
      window.localStorage.removeItem(REMEMBER_KEY);
    } catch {
      // Ignore storage errors
    }
    setLoggedInEmail('');
  }, []);

  const updateCurrentUser = useCallback(
    (patch) => {
      if (!loggedInEmail) return false;
      let updated = false;
      updateUsers((allUsers) =>
        allUsers.map((user) => {
          if (normalizeEmail(user.email) !== loggedInEmail) return user;
          updated = true;
          const nextUser = typeof patch === 'function' ? patch(user) : { ...user, ...patch };
          return nextUser;
        })
      );
      return updated;
    },
    [loggedInEmail, updateUsers]
  );

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        isAuthenticated: Boolean(currentUser),
        login,
        signup,
        logout,
        updateCurrentUser,
        refreshUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
