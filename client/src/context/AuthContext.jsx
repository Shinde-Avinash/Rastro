import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const lastActivity = useRef(Date.now());

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  useEffect(() => {
    // Check local storage for token and user
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (token && storedUser) {
      try {
        const decoded = jwtDecode(token);
        const currentTime = Date.now() / 1000;
        
        if (decoded.exp < currentTime) {
          // Token expired
          logout();
        } else {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Invalid token:", error);
        logout();
      }
    }
    setLoading(false);
  }, []);

  // Inactivity Logic
  useEffect(() => {
    if (!user) return;

    // Reset timer on these events
    const events = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    
    const updateActivity = () => {
        lastActivity.current = Date.now();
    };

    events.forEach(event => window.addEventListener(event, updateActivity));

    // Check for inactivity every minute
    const checkInactivity = setInterval(() => {
        const now = Date.now();
        const inactiveTime = now - lastActivity.current;
        const limit = 15 * 60 * 1000; // 15 minutes in milliseconds

        if (inactiveTime > limit) {
            console.log("User inactive for 15 minutes. Logging out.");
            logout();
        }
    }, 60000); // Check every 60 seconds

    return () => {
        events.forEach(event => window.removeEventListener(event, updateActivity));
        clearInterval(checkInactivity);
    };
  }, [user]);

  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
    lastActivity.current = Date.now();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
