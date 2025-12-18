import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import API_BASE_URL from '../config/api';

export default function PaymentSystem() {
  const [amount, setAmount] = useState('9.99');
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const handlePayment = async () => {
    if (!isAuthenticated) {
      alert('Please sign in first');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('access_token');
      const userEmail = localStorage.getItem('user_email') || 'user@example.com'; // Get from user context

      const response = await fetch(`${API_BASE_URL}/payments/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          purchase_units: [{
            amount: {
              currency_code: 'USD',
              value: amount
            },
            description: 'Premium Plan'
          }],
          email: userEmail,
          return_url: `${window.location.origin}/payment/success`,
          cancel_url: `${window.location.origin}/payment/cancel`
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Payment failed');
      }

      const order = await response.json();
      // Apex returns the PayPal approval URL in the response
      if (order.links && order.links.length > 0) {
        const approvalLink = order.links.find(link => link.rel === 'approve');
        if (approvalLink) {
          window.location.href = approvalLink.href;
        } else {
          throw new Error('No approval URL found');
        }
      } else {
        throw new Error('Invalid payment response');
      }

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg">
      <h3 className="text-xl font-bold mb-4">Premium Plan - ${amount}</h3>

      <div className="mb-4">
        <label className="block text-sm mb-2">Amount (USD)</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 border rounded"
          min="0.01"
        />
      </div>

      <ul className="mb-4 text-sm space-y-1">
        <li>• Unlimited projects</li>
        <li>• Advanced analytics</li>
        <li>• Priority support</li>
      </ul>

      <button
        onClick={handlePayment}
        disabled={loading || !isAuthenticated}
        className="w-full bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Pay with PayPal'}
      </button>

      {!isAuthenticated && (
        <p className="text-red-500 text-sm mt-2">Please sign in to make a payment</p>
      )}
    </div>
  );
}

