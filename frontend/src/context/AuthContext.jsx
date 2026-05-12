import { createContext, useContext, useState, useEffect } from 'react';
import { apiLogin, apiRegister, apiMe, STORAGE_KEYS } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (!token) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const me = await apiMe(token);
        // Backend returns user without password; we expect { _id, role, name, email }
        setUser(me);
      } catch {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async (email, password) => {
    const { token, user: userData } = await apiLogin({ email, password });
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    // Normalize to shape used by the rest of the app: id + role + name
    setUser({
      id: userData.id,
      role: userData.role,
      name: userData.name,
      email: userData.email,
    });
    return token;
  };

  const register = async (userData) => {
    await apiRegister(userData);
    // Keep behavior simple: after registering, force client to login (Auth.jsx expects this).
    return true;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
