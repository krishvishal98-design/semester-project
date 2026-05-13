import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../api/config';
import GoogleLoginModal from '../components/GoogleLoginModal';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [onGoogleSuccessCallback, setOnGoogleSuccessCallback] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        setUser(JSON.parse(userInfo));
      } catch (e) {
        localStorage.removeItem('userInfo');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUser(data);
      return data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Login failed';
      throw new Error(message);
    }
  };

  const signup = async (name, username, email, password) => {
    try {
      const { data } = await axios.post(`${API_BASE_URL}/auth/signup`, { name, username, email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUser(data);
      return data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Signup failed';
      throw new Error(message);
    }
  };

  const googleLogin = (callback) => {
    setOnGoogleSuccessCallback(() => callback);
    setIsGoogleModalOpen(true);
  };

  const handleGoogleSuccess = async (googleData) => {
    try {
      const { data } = await axios.post(`${API_BASE_URL}/auth/google`, googleData);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUser(data);
      if (onGoogleSuccessCallback) onGoogleSuccessCallback(data);
      toast.success('Successfully logged in with Google');
      return data;
    } catch (error) {
      console.error('Backend Google Login Error:', error);
      toast.error('Google login failed. Please try again.');
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, googleLogin, logout }}>
      {children}
      <GoogleLoginModal 
        isOpen={isGoogleModalOpen} 
        onClose={() => setIsGoogleModalOpen(false)} 
        onLogin={handleGoogleSuccess}
      />
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
