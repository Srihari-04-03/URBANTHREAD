import { createContext, useContext, useState } from 'react';

// Demo authentication stored in the browser. Use a backend for real users.
const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const hash = async (text) => {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => read('urbanthread_session', null));

  const startSession = ({ name, email }) => {
    write('urbanthread_session', { name, email });
    setUser({ name, email });
  };

  const register = async (name, email, password) => {
    const users = read('urbanthread_users', []);
    const id = email.trim().toLowerCase();
    if (users.some((u) => u.email === id)) throw new Error('This email is already registered. Log in instead.');
    const account = { name: name.trim(), email: id, password: await hash(password) };
    write('urbanthread_users', [...users, account]);
    startSession(account);
  };

  const login = async (email, password) => {
    const hashed = await hash(password);
    const account = read('urbanthread_users', []).find(
      (u) => u.email === email.trim().toLowerCase() && u.password === hashed);
    if (!account) throw new Error('Wrong email or password.');
    startSession(account);
  };

  const logout = () => {
    localStorage.removeItem('urbanthread_session');
    setUser(null);
  };

  const getOrders = () => read('urbanthread_orders', []).filter((o) => o.email === user?.email);

  const addOrder = (items, total) => {
    const order = { id: Date.now(), email: user.email, date: new Date().toLocaleDateString(), items, total };
    write('urbanthread_orders', [order, ...read('urbanthread_orders', [])]);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, getOrders, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
};
