import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import API_BASE_URL from '../config/api';

export default function PaymentSuccess() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const capturePayment = async () => {
      // Get order_id from URL query parameters
      // PayPal returns 'token' parameter, but we also support 'order_id' for manual testing
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get('token') || urlParams.get('order_id');

      if (!orderId) {
        setError('No order ID found in URL. PayPal should redirect with a token parameter.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/payments/capture-order`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            order_id: orderId,
            user_id: user?.user_id || null,
            user_email: user?.email || null
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.detail || 'Failed to capture payment');
        }

        const result = await response.json();
        console.log('Payment captured:', result);
        setLoading(false);
      } catch (err) {
        console.error('Payment capture error:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    capturePayment();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black1">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Processing your payment...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black1">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
          <div className="text-red-500 text-5xl mb-4">✕</div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Payment Error</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black1">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
        <div className="text-green-500 text-5xl mb-4">✓</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Payment Successful!</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Thank you for your purchase. Your payment has been processed successfully.
        </p>
        <div className="space-y-3">
          <a
            href="/?view=profile"
            className="block w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
          >
            View My Profile & Purchase History
          </a>
          <a
            href="/"
            className="block w-full px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}

