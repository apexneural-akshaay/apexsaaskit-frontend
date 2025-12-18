import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Login from './Login';
import Signup from './Signup';
import ForgotPassword from './ForgotPassword';
import ResetPassword from './ResetPassword';

export default function AuthPage({ initialView = 'login' }) {
  const [currentView, setCurrentView] = useState(initialView);
  const { isAuthenticated } = useAuth();

  // Check for reset token in URL on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      setCurrentView('reset');
    }
  }, []);

  // Redirect to home if already authenticated (except for reset password with token)
  useEffect(() => {
    if (isAuthenticated && currentView !== 'reset') {
      window.location.href = '/';
    }
  }, [isAuthenticated, currentView]);

  const switchToLogin = () => setCurrentView('login');
  const switchToSignup = () => setCurrentView('signup');
  const switchToForgot = () => setCurrentView('forgot');
  const switchToReset = () => setCurrentView('reset');

  return (
    <div className="min-h-screen flex items-center justify-center">
      {currentView === 'login' && (
        <Login 
          onSwitchToSignup={switchToSignup} 
          onSwitchToForgot={switchToForgot} 
        />
      )}
      {currentView === 'signup' && (
        <Signup onSwitchToLogin={switchToLogin} />
      )}
      {currentView === 'forgot' && (
        <ForgotPassword onSwitchToLogin={switchToLogin} />
      )}
      {currentView === 'reset' && (
        <ResetPassword onSwitchToLogin={switchToLogin} />
      )}
    </div>
  );
}
