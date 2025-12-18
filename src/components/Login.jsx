import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Login({ onSwitchToSignup, onSwitchToForgot }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      window.location.href = '/';
    }
  }, [isAuthenticated]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      window.location.href = '/';
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    /* FULL VIEWPORT – NO SCROLL */
    <div className="h-screen w-full flex items-center justify-center bg-gray-50 dark:bg-black1 px-4">

      {/* AUTH CONTAINER */}
      <div className="relative w-full max-w-md">

        {/* BACK TO HOME (FLOATING, NOT TAKING SPACE) */}
        <button
          onClick={() => (window.location.href = '/')}
          className="absolute -top-14 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          ← Back to Home
        </button>

        {/* LOGIN CARD */}
        <div className="w-full p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">

          <h2 className="text-2xl font-bold mb-5 text-center text-gray-900 dark:text-white">
            Sign In
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-lg bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 transition"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* LINKS */}
          <div className="mt-5 flex flex-col items-center gap-2">
            <button
              onClick={onSwitchToForgot}
              className="text-orange-500 hover:text-orange-700 text-sm"
            >
              Forgot Password?
            </button>

            <button
              onClick={onSwitchToSignup}
              className="text-blue-500 hover:text-blue-700 text-sm"
            >
              Need an account? Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
