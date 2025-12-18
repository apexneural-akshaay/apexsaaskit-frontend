import React from 'react';

export default function PaymentCancel() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black1">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
        <div className="text-yellow-500 text-5xl mb-4">⚠</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Payment Cancelled</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Your payment was cancelled. No charges were made to your account.
        </p>
        <a
          href="/#pricing"
          className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors"
        >
          Back to Pricing
        </a>
      </div>
    </div>
  );
}

