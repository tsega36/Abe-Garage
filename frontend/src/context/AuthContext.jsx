import { createContext, useContext, useState, useEffect } from 'react';
import { fetchProfile } from '../services/authService';

// Create the AuthContext
export const AuthContext = createContext();

// AuthProvider provides authentication state to the app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);      // Store logged-in user info
  const [loading, setLoading] = useState(true); // Loading state while fetching profile

  // Load user profile from API if token exists
  const loadUser = async () => {
    try {
      const data = await fetchProfile();
      setUser(data); // Save user info
    } catch {
      setUser(null);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  // On mount, check for token and load user
  useEffect(() => {
    if (localStorage.getItem('token')) loadUser();
    else setLoading(false);
  }, []);

  // Login function saves token and reloads user
  const login = (token) => {
    localStorage.setItem('token', token);
    loadUser();
  };

  // Logout function removes token and clears user
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use AuthContext easily
export const useAuth = () => useContext(AuthContext);
