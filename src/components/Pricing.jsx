import React, { useState, useEffect } from "react";
import { useAuth } from '../contexts/AuthContext';
import API_BASE_URL from '../config/api';

export default function Pricing() {
  const [loading, setLoading] = useState(false);
  const [userPayments, setUserPayments] = useState([]);
  const [loadingPayments, setLoadingPayments] = useState(true);
  const [planConfig, setPlanConfig] = useState({
    starter: { price: 99, file: 'ID.pdf' },
    pro: { price: 199, file: 'AKSHAAY.pdf' }
  });
  const { isAuthenticated, user } = useAuth();

  // Fetch plan configuration on mount
  useEffect(() => {
    const fetchPlanConfig = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/plans/config`);
        if (response.ok) {
          const data = await response.json();
          setPlanConfig({
            starter: data.starter_plan,
            pro: data.pro_plan
          });
        }
      } catch (error) {
        console.error('Failed to fetch plan config:', error);
      }
    };
    fetchPlanConfig();
  }, []);

  // Fetch user payments on mount and when user changes
  useEffect(() => {
    const fetchPayments = async () => {
      if (!isAuthenticated || !user?.user_id) {
        setLoadingPayments(false);
        setUserPayments([]);
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/payments/user/${user.user_id}`);
        if (response.ok) {
          const data = await response.json();
          const payments = data.payments || [];
          setUserPayments(payments);
          console.log(`📊 Loaded ${payments.length} payments for user`);
        }
      } catch (error) {
        console.error('Failed to fetch payments:', error);
      } finally {
        setLoadingPayments(false);
      }
    };

    fetchPayments();
  }, [isAuthenticated, user?.user_id]);

  // Check if user has paid Pro plan - handle both lowercase and uppercase status
  const hasProPlan = userPayments.some(p => {
    const amountMatch = Math.abs(p.amount - planConfig.pro.price) < 0.01;
    const statusMatch = p.status && p.status.toLowerCase() === 'completed';
    return amountMatch && statusMatch;
  });
  
  // Check if user has paid Starter plan - handle both lowercase and uppercase status
  const hasStarterPlan = userPayments.some(p => {
    const amountMatch = Math.abs(p.amount - planConfig.starter.price) < 0.01;
    const statusMatch = p.status && p.status.toLowerCase() === 'completed';
    return amountMatch && statusMatch;
  });
  
  // Debug logging
  useEffect(() => {
    if (userPayments.length > 0) {
      console.log('💰 User payments:', userPayments);
      console.log('✅ Has Pro Plan:', hasProPlan);
      console.log('✅ Has Starter Plan:', hasStarterPlan);
    }
  }, [userPayments, hasProPlan, hasStarterPlan]);

  const handleGetPro = async () => {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      window.location.href = '/?view=auth&auth=login';
      return;
    }

    // If user already has Pro plan, redirect to profile
    if (hasProPlan) {
      alert('You already have the Pro plan! Redirecting to your profile...');
      window.location.href = '/?view=profile';
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/payments/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: planConfig.pro.price,
          currency: 'USD',
          description: 'Pro Plan - Lifetime Access',
          return_url: `${window.location.origin}/payment/success`,
          cancel_url: `${window.location.origin}/payment/cancel`,
          user_id: user?.user_id || null,
          user_email: user?.email || null
        })
      });

      if (!response.ok) {
        const error = await response.json();
        const errorMessage = error.detail || 'Failed to create payment';
        alert(errorMessage);
        // If validation error, redirect to profile
        if (response.status === 400) {
          window.location.href = '/?view=profile';
        }
        setLoading(false);
        return;
      }

      const order = await response.json();
      
      if (order.approval_url) {
        // Redirect to PayPal approval page
        window.location.href = order.approval_url;
      } else {
        throw new Error('No approval URL received');
      }
    } catch (error) {
      alert(error.message);
      setLoading(false);
    }
  };

  const handleGetStarter = async () => {
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      window.location.href = '/?view=auth&auth=login';
      return;
    }

    // If user already has Pro plan, they can't buy Starter
    if (hasProPlan) {
      alert('You already have the Pro plan! Redirecting to your profile...');
      window.location.href = '/?view=profile';
      return;
    }

    // If user already has Starter plan, show message and redirect
    if (hasStarterPlan) {
      alert('You already purchased the Starter plan. You can upgrade to Pro plan. Redirecting to your profile...');
      window.location.href = '/?view=profile';
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/payments/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: planConfig.starter.price,
          currency: 'USD',
          description: 'Starter Plan - Lifetime Access',
          return_url: `${window.location.origin}/payment/success`,
          cancel_url: `${window.location.origin}/payment/cancel`,
          user_id: user?.user_id || null,
          user_email: user?.email || null
        })
      });

      if (!response.ok) {
        const error = await response.json();
        const errorMessage = error.detail || 'Failed to create payment';
        alert(errorMessage);
        // If validation error, redirect to profile
        if (response.status === 400) {
          window.location.href = '/?view=profile';
        }
        setLoading(false);
        return;
      }

      const order = await response.json();
      
      if (order.approval_url) {
        window.location.href = order.approval_url;
      } else {
        throw new Error('No approval URL received');
      }
    } catch (error) {
      alert(error.message);
      setLoading(false);
    }
  };
  return (
    <section className="flex justify-center items-center w-full bg-white dark:bg-black1 py-12">
      <div className="max-w-[1440px] w-full px-4 sm:px-12">
        <div className="max-w-[600px] mx-auto mb-16 text-center">
          <h2 className="text-[42px] leading-[50px] font-bold mb-4 text-black1 dark:text-white">
            Get ApexSaaSKit
          </h2>
          <p className="text-[#7B7E83] dark:text-[#808389] text-lg font-medium">
            One-time payment. Lifetime access. All modules included. Free updates forever.
          </p>
        </div>

        <div className="flex gap-8 items-stretch justify-center flex-col lg:flex-row">
          {/* Starter Plan */}
          <div className="relative max-w-[380px] w-full border-2 border-borderlight dark:border-borderdark rounded-2xl bg-white dark:bg-card-dark p-8 hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-black1 dark:text-white mb-2">Starter</h3>
              <p className="text-[#7B7E83] dark:text-[#808389] text-base">Perfect for getting started</p>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold text-black1 dark:text-white">${planConfig.starter.price}</span>
              <span className="text-[#7B7E83] dark:text-[#808389] text-lg ml-2">one-time</span>
            </div>
            <button 
              onClick={handleGetStarter}
              disabled={loading || hasStarterPlan || hasProPlan}
              className="w-full font-semibold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-4 mb-8 shadow-md hover:shadow-lg disabled:opacity-50"
            >
              {loading ? 'Processing...' : hasStarterPlan ? 'Already Purchased' : hasProPlan ? 'Upgrade to Pro' : 'Get Started'}
            </button>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>All basic modules</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Stripe payments</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Email integration</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>SEO setup</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Free updates</span>
              </li>
            </ul>
          </div>

          {/* Pro Plan - Featured */}
          <div className="relative max-w-[380px] w-full border-2 border-primary rounded-2xl bg-gradient-to-b from-white to-primary/5 dark:from-card-dark dark:to-primary/10 p-8 shadow-hard hover:shadow-glow transition-all duration-300 scale-105 lg:scale-110">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-2 rounded-full text-sm font-bold shadow-medium animate-pulse">✨ Most Popular</span>
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-black1 dark:text-white mb-2">Pro</h3>
              <p className="text-[#7B7E83] dark:text-[#808389] text-base">Everything you need to launch</p>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold text-black1 dark:text-white">${planConfig.pro.price}</span>
              <span className="text-[#7B7E83] dark:text-[#808389] text-lg ml-2">one-time</span>
            </div>
            <button 
              onClick={handleGetPro}
              disabled={loading || hasProPlan}
              className="w-full font-semibold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-primary to-primary-hover hover:shadow-glow text-white px-6 py-4 mb-8 shadow-lg disabled:opacity-50"
            >
              {loading ? 'Processing...' : hasProPlan ? 'Already Purchased' : 'Get Pro'}
            </button>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Everything in Starter</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>PostgreSQL + Prisma</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>n8n & Make integration</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>WordPress CMS</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Full documentation</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Priority support</span>
              </li>
            </ul>
          </div>

          {/* Enterprise Plan
          <div className="relative max-w-[380px] w-full border-2 border-borderlight dark:border-borderdark rounded-2xl bg-white dark:bg-card-dark p-8 hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-black1 dark:text-white mb-2">Enterprise</h3>
              <p className="text-[#7B7E83] dark:text-[#808389] text-base">For serious builders</p>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold text-black1 dark:text-white">$399</span>
              <span className="text-[#7B7E83] dark:text-[#808389] text-lg ml-2">one-time</span>
            </div>
            <button className="w-full font-semibold text-sm rounded-xl hover:scale-105 active:scale-95 transition-all duration-200 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-4 mb-8 shadow-md hover:shadow-lg">
              Get Enterprise
            </button>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Everything in Pro</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Advanced integrations</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Custom modules</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>White-label options</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>1-on-1 onboarding</span>
              </li>
              <li className="flex items-start gap-2 text-base font-medium text-black1 dark:text-white">
                <span className="text-primary mt-1">✓</span>
                <span>Lifetime support</span>
              </li>
            </ul>
          </div> */}
        </div>
      </div>
    </section>
  );
}
