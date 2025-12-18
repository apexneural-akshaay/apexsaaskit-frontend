import React, { useState, useEffect } from "react";
import { useAuth } from "./contexts/AuthContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import StopCoding from "./components/StopCoding";
import AuthProfiles from "./components/AuthProfiles";
import Emails from "./components/Emails";
import Payments from "./components/Payments";
import Database from "./components/Database";
import SaveMoney from "./components/SaveMoney";
import AboutMe from "./components/AboutMe";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WordPressCMS from './components/WordPressCMS'
import AuthPage from './components/AuthPage';
import UserProfile from './components/UserProfile';
import PaymentSuccess from './components/PaymentSuccess';
import PaymentCancel from './components/PaymentCancel';

function App() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing', 'auth', or 'profile'
  const [authView, setAuthView] = useState('login'); // 'login' or 'signup'
  const { isAuthenticated } = useAuth();

  // Check for reset token in URL on mount and payment routes
  useEffect(() => {
    const path = window.location.pathname;
    
    // Check for payment success/cancel routes
    if (path === '/payment/success') {
      setCurrentView('payment-success');
      return;
    }
    if (path === '/payment/cancel') {
      setCurrentView('payment-cancel');
      return;
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    if (token) {
      // If token exists in URL, show auth page with reset view
      setCurrentView('auth');
      setAuthView('reset');
    }
    
    // Check for view query parameter
    const view = urlParams.get('view');
    if (view === 'auth') {
      const authType = urlParams.get('auth');
      if (authType) {
        setAuthView(authType);
      }
      setCurrentView('auth');
    } else if (view === 'profile') {
      setCurrentView('profile');
    }
    
    // Check if user is trying to access auth pages while logged in
    if (isAuthenticated && currentView === 'auth') {
      // Redirect to home if already authenticated
      setCurrentView('landing');
    }
  }, [isAuthenticated, currentView]);

  // Handle hash navigation when landing page loads
  useEffect(() => {
    if (currentView === 'landing') {
      const hash = window.location.hash;
      if (hash) {
        // Small delay to ensure DOM is ready
        setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
      }
    }
  }, [currentView]);

  const handleShowAuth = (view) => {
    // Don't allow access to auth pages if already logged in
    if (isAuthenticated) {
      return;
    }
    setAuthView(view);
    setCurrentView('auth');
  };

  const handleShowLanding = () => {
    setCurrentView('landing');
  };

  const handleShowProfile = () => {
    setCurrentView('profile');
  };

  // Handle navigation to sections from header
  const handleNavToSection = (sectionId) => {
    // If not on landing page, navigate to landing first
    if (currentView !== 'landing') {
      // Update URL to remove query params and add hash
      window.history.pushState(null, '', `/${sectionId}`);
      setCurrentView('landing');
      // Wait for view to change, then scroll
      setTimeout(() => {
        const element = document.querySelector(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      // Already on landing page, update URL and scroll
      window.history.pushState(null, '', `/${sectionId}`);
      const element = document.querySelector(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Show payment success page
  if (currentView === 'payment-success') {
    return <PaymentSuccess />;
  }

  // Show payment cancel page
  if (currentView === 'payment-cancel') {
    return <PaymentCancel />;
  }

  // Show profile page
  if (currentView === 'profile') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-black1">
        <Header 
          onShowAuth={handleShowAuth} 
          onShowProfile={handleShowProfile}
          onNavToSection={handleNavToSection}
        />
        <UserProfile />
      </div>
    );
  }

  // Show auth page only if not authenticated
  if (currentView === 'auth' && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-black1">
        <div className="container mx-auto px-4 py-8">
          {/* <div className="flex justify-center mb-8">
            <button
              onClick={handleShowLanding}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </button>
          </div> */}
          <AuthPage initialView={authView} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black1 w-full flex flex-col font-inter">
      <Header 
        onShowAuth={handleShowAuth} 
        onShowProfile={handleShowProfile}
        onNavToSection={handleNavToSection}
      />
      <Hero />
      <Features />
      <StopCoding />
      <AuthProfiles />
      <Emails />
      <Payments />
      <Database />
      <WordPressCMS/>
      <SaveMoney />

      <div id="aboutme">
        <AboutMe />
      </div>

      <div id="pricing">
        <Pricing />
      </div>

      <Testimonials />

      <div id="faq">
        <FAQ />
      </div>

      <Footer />
    </div>
  );
}
export default App;
