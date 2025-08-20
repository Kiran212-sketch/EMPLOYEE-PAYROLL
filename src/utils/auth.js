// Simple auth utilities for client-side demo authentication
// Stores a dummy token in localStorage or sessionStorage based on "remember me"

const TOKEN_KEY = 'auth_token';
const COOKIES_KEY = 'cookies_accepted';

export function isAuthenticated() {
  try {
    return Boolean(
      window.localStorage.getItem(TOKEN_KEY) ||
      window.sessionStorage.getItem(TOKEN_KEY)
    );
  } catch (e) {
    return false;
  }
}

export function login(email, password, remember) {
  // In a real app, call an API. Here we accept any non-empty creds
  if (!email || !password) return false;
  const token = `devsquad.${btoa(email)}.${Date.now()}`;
  try {
    if (remember) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.sessionStorage.setItem(TOKEN_KEY, token);
    }
    return true;
  } catch (e) {
    return false;
  }
}

export function logout() {
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(TOKEN_KEY);
  } catch (e) {
    // ignore
  }
}

export function hasAcceptedCookies() {
  try {
    return window.localStorage.getItem(COOKIES_KEY) === 'true';
  } catch (e) {
    return false;
  }
}

export function acceptCookies() {
  try {
    window.localStorage.setItem(COOKIES_KEY, 'true');
  } catch (e) {
    // ignore
  }
}



