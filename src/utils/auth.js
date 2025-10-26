const SESSION_KEY = 'ticketapp_session';
const USERS_KEY = 'ticketapp_users';

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return !!getSession();
}

export function setSession(email) {
  const token = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  localStorage.setItem(SESSION_KEY, JSON.stringify({ token, email, ts: Date.now() }));
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addUser(email, password) {
  const users = getUsers();
  if (users.find(u => u.email === email)) return { ok: false, error: 'User already exists.' };
  users.push({ email, password });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return { ok: true };
}

export function validateUser(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  return !!user;
}

// preload a test user if missing
(function preload() {
  const users = getUsers();
  if (!users.find(u => u.email === 'test@ticketapp.local')) {
    users.push({ email: 'test@ticketapp.local', password: 'Password123!' });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
})();