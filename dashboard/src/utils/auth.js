export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3002";
export const LANDING_URL = process.env.REACT_APP_LANDING_URL || "http://localhost:3000";

export function getToken() {
  return localStorage.getItem("token");
}

export function getUser() {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}

export function saveSession(token, user) {
  localStorage.setItem("token", token);
  if (user) localStorage.setItem("user", JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = LANDING_URL;
}

// Ready-to-spread headers object for any authenticated axios/fetch call:
//   axios.get(url, { headers: authHeader() })
export function authHeader() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
