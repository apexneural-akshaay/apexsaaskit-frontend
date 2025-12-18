import React, { useState } from 'react';
import API_BASE_URL from '../config/api';

export default function ForgotPassword({ onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [resetToken, setResetToken] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Password reset email sent! Check your email for the reset token.');
        setResetToken(data.reset_token);
      } else {
        setMessage(data.detail || 'Failed to send reset email');
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-black1 px-4">

      {/* BACK TO HOME */}
      <button
        onClick={() => (window.location.href = '/')}
        className="mb-6 flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        ← Back to Home
      </button>

      {/* FORGOT PASSWORD CARD */}
      <div className="w-full max-w-md p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">

        <h2 className="text-2xl font-bold mb-4 text-center text-gray-900 dark:text-white">
          Forgot Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 text-white p-2 rounded hover:bg-orange-600 disabled:opacity-50 transition"
          >
            {loading ? 'Sending...' : 'Send Reset Email'}
          </button>
        </form>

        {message && (
          <div className={`mt-4 p-3 rounded ${message.includes('sent') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}

        {resetToken && (
          <div className="mt-4 p-3 bg-yellow-100 text-yellow-700 rounded">
            <strong>Demo Token:</strong> {resetToken}
            <br />
            <small>In a real app, this would be emailed to you.</small>
          </div>
        )}

        {/* SWITCH TO LOGIN */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={onSwitchToLogin}
            className="text-orange-500 hover:text-orange-700 text-sm"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

