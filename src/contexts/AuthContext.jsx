import React, { createContext, useContext, useState, useEffect } from 'react';
import API_BASE_URL from '../config/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    // Return default values instead of throwing to prevent white screen
    return {
      user: null,
      login: async () => {},
      signup: async () => {},
      logout: () => {},
      loading: false,
      isAuthenticated: false
    };
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Initialize user from localStorage on mount
  useEffect(() => {
    const userData = localStorage.getItem('user_data');
    const userId = localStorage.getItem('user_id');
    
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        // Ensure fallbacks for name/username
        if (parsed && parsed.email) {
          parsed.username = parsed.username || parsed.email.split('@')[0];
          parsed.first_name = parsed.first_name || parsed.name || parsed.username;
          parsed.name = parsed.name || parsed.first_name || parsed.username;
          // Add user_id if available
          if (userId) {
            parsed.user_id = userId;
          }
        }
        setUser(parsed);
      } catch (e) {
        // Fallback to email only
        const userEmail = localStorage.getItem('user_email');
        if (userEmail) {
          setUser({ email: userEmail, user_id: userId || null });
        }
      }
    } else {
      const userEmail = localStorage.getItem('user_email');
      if (userEmail) {
        setUser({ email: userEmail, user_id: userId || null });
      }
    }
    
    // If user_id is missing but email is present, fetch it from backend
    if (!userId && userData) {
      try {
        const parsed = JSON.parse(userData);
        if (parsed && parsed.email) {
          fetch(`${API_BASE_URL}/auth/get-user-id?email=${encodeURIComponent(parsed.email)}`)
            .then(res => res.json())
            .then(data => {
              if (data.user_id) {
                localStorage.setItem('user_id', data.user_id);
                setUser(prev => ({ ...prev, user_id: data.user_id }));
              }
            })
            .catch(err => console.error('Failed to fetch user_id:', err));
        }
      } catch (e) {
        // Ignore parse errors
      }
    }
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) throw new Error('Login failed');

      const result = await response.json(); // This now contains tokens and user info
      localStorage.setItem('access_token', result.access_token);
      localStorage.setItem('refresh_token', result.refresh_token);
      
      const userData = { 
        email: result.email,
        username: result.username || result.email.split('@')[0],
        first_name: result.first_name || result.email.split('@')[0],
        name: result.first_name || result.email.split('@')[0],
        user_id: result.user_id // Store user_id from backend
      };
      localStorage.setItem('user_email', userData.email);
      localStorage.setItem('user_data', JSON.stringify(userData));
      localStorage.setItem('user_id', userData.user_id); // Store user_id separately
      setUser(userData);

      alert('Successfully signed in!');

      return result;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email, password, firstName, username) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          password_confirm: password, // Apex requires password confirmation
          username: username || email.split('@')[0], // Default username from email
          first_name: firstName
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Signup failed');
      }

      const result = await response.json();
      
      // Store user data from signup response
      // Backend returns: { message, user_id, email, username }
      const userData = {
        email: result.email || email,
        username: result.username || username || email.split('@')[0],
        first_name: firstName, // Store what user entered
        name: firstName,
        user_id: result.user_id
      };
      
      localStorage.setItem('user_email', userData.email);
      localStorage.setItem('user_data', JSON.stringify(userData));
      setUser(userData);

      return result;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_data');
    localStorage.removeItem('user_id'); // Remove user_id on logout
    setUser(null);
    alert('Successfully signed out!');
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      signup,
      logout,
      loading,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

