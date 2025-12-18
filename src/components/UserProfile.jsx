import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import API_BASE_URL from '../config/api';

export default function UserProfile() {
  const { user } = useAuth(); // Removed logout here since header has it
  const [payments, setPayments] = useState([]);
  const [loadingPayments, setLoadingPayments] = useState(true);
  const [availableMaterials, setAvailableMaterials] = useState([]);
  const [loadingMaterials, setLoadingMaterials] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);

  const displayName = user?.first_name || user?.name || user?.username || (user?.email ? user.email.split('@')[0] : 'Not provided');
  const displayUsername = user?.username || (user?.email ? user.email.split('@')[0] : 'Not provided');
  const displayEmail = user?.email || 'Not provided';

  // Fetch payments
  useEffect(() => {
    const fetchPayments = async () => {
      if (!user?.user_id) return setLoadingPayments(false);

      try {
        const response = await fetch(`${API_BASE_URL}/payments/user/${user.user_id}`);
        if (response.ok) {
          const data = await response.json();
          setPayments(data.payments || []);
        }
      } catch (error) {
        console.error('Failed to fetch payments:', error);
      } finally {
        setLoadingPayments(false);
      }
    };
    fetchPayments();
  }, [user?.user_id]);

  // Fetch materials
  useEffect(() => {
    const fetchMaterials = async () => {
      if (!user?.user_id) return setLoadingMaterials(false);

      try {
        const response = await fetch(`${API_BASE_URL}/materials/available?user_id=${user.user_id}`);
        if (response.ok) {
          const data = await response.json();
          setAvailableMaterials(data.files || []);
          setHasAccess(data.has_access || false);
        }
      } catch (error) {
        console.error('Failed to fetch materials:', error);
      } finally {
        setLoadingMaterials(false);
      }
    };
    fetchMaterials();
  }, [user?.user_id]);

  // Handle download
  const handleDownload = async (filename) => {
    try {
      const response = await fetch(`${API_BASE_URL}/materials/download/${filename}?user_id=${user.user_id}`);
      if (!response.ok) {
        const error = await response.json();
        alert(error.detail || 'Failed to download file');
        return;
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download file');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black1 pt-20 px-4">
        <p className="text-gray-600 dark:text-gray-400 text-lg">Please sign in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black1 pt-20 px-4">
      <div className="max-w-3xl mx-auto space-y-8">

        {/* Profile Header */}
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Your Profile</h1>

        {/* Profile Info Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</p>
            <p className="mt-1 text-gray-900 dark:text-white font-semibold">{displayName}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Username</p>
            <p className="mt-1 text-gray-900 dark:text-white font-semibold">{displayUsername}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</p>
            <p className="mt-1 text-gray-900 dark:text-white font-semibold">{displayEmail}</p>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Payment History</h2>

          {loadingPayments ? (
            <div className="text-center py-6">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Loading payments...</p>
            </div>
          ) : payments.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">No payments found.</p>
          ) : (
            <div className="space-y-3">
              {payments.map((p) => (
                <div key={p.id} className="flex justify-between items-center bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">${p.amount} {p.currency}</p>
                    {p.description && <p className="text-sm text-gray-500 dark:text-gray-400">{p.description}</p>}
                    <p className="text-xs text-gray-400 dark:text-gray-300 mt-1">Order: {p.order_id || p.paypal_order_id || 'N/A'}</p>
                    {p.created_at && <p className="text-xs text-gray-400 dark:text-gray-300">Date: {new Date(p.created_at).toLocaleDateString()}</p>}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${p.status.toLowerCase() === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'}`}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Materials */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Materials</h2>

          {loadingMaterials ? (
            <div className="text-center py-6">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-gray-600 dark:text-gray-400">Loading materials...</p>
            </div>
          ) : !hasAccess ? (
            <div className="text-center py-6 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700">
              <p className="text-gray-600 dark:text-gray-400 mb-2">Purchase to access materials</p>
              <a href="/#pricing" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition">
                View Plans
              </a>
            </div>
          ) : availableMaterials.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">No materials available.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {availableMaterials.map((file, idx) => (
                <div key={idx} className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg">
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{file.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{file.plan} Plan</p>
                  </div>
                  <button onClick={() => handleDownload(file.filename)} className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition">
                    Download
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Back to Home */}
        <div className="flex justify-end mt-6">
          <a href="/" className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
