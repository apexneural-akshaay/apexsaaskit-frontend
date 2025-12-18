import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Signup({ onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [username, setUsername] = useState('');
  const { signup, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      window.location.href = '/';
    }
  }, [isAuthenticated]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(email, password, firstName, username);
      window.location.href = '/';
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    /* FULL VIEWPORT – NO SCROLL */
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-black1 px-4">

      {/* BACK TO HOME */}
      <button
        onClick={() => (window.location.href = '/')}
        className="mb-6 flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        ← Back to Home
      </button>

      {/* SIGNUP CARD */}
      <div className="w-full max-w-md p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">

        <h2 className="text-2xl font-bold mb-4 text-center text-gray-900 dark:text-white">
          Sign Up
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600 disabled:opacity-50 transition"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        {/* SWITCH TO LOGIN */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={onSwitchToLogin}
            className="text-green-500 hover:text-green-700 text-sm"
          >
            Have an account? Sign in
          </button>
        </div>
      </div>
    </div>
  );
}
