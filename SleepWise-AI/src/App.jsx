import React, { useEffect, useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AssessmentPage from './pages/AssessmentPage';
import InsightsPage from './pages/InsightsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { supabase } from './lib/supabase';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [toastMessage, setToastMessage] = useState(null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Check the user's existing login session
  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('Session error:', error.message);
      }

      setUser(data?.session?.user ?? null);
      setAuthLoading(false);
    });

    const { data: authListener } =
      supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        setAuthLoading(false);
      });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);

    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleNavigate = (tab) => {
    // Require login for assessment and insights
    if (
      ['Assessment', 'Insights'].includes(tab) &&
      !user
    ) {
      setActiveTab('Login');
      showToast('Please log in to continue.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartAssessment = () => {
    handleNavigate('Assessment');
  };

  const handleLearnMore = () => {
    const el = document.getElementById('feature-cards');

    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      showToast(
        'SleepWise AI analyzes sleep and lifestyle information using SVM classification.'
      );
    }
  };

  const handleAuthSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    setActiveTab('Home');
    showToast('Welcome to SleepWise AI!');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      showToast('Unable to log out. Please try again.');
      return;
    }

    setUser(null);
    setActiveTab('Home');
    showToast('You have logged out successfully.');
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7FBF9]">
        <p className="text-emerald-900 font-medium">
          Loading SleepWise AI...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FBF9] text-gray-800 flex flex-col font-sans selection:bg-brand-100 selection:text-brand-900">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-brand-900 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium border border-brand-700/50 flex items-center gap-3 animate-fade-in transition-all">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        user={user}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div className="flex-1">

        {activeTab === 'Home' && (
          <HomePage
            onStartAssessment={handleStartAssessment}
            onLearnMore={handleLearnMore}
          />
        )}

        {activeTab === 'Assessment' && user && (
        <AssessmentPage
  onReturnHome={() => handleNavigate('Home')}
  onViewInsights={() => handleNavigate('Insights')}
/>
        )}

      {activeTab === 'Insights' && (
  <InsightsPage
    onStartAssessment={handleStartAssessment}
    onViewContact={() => handleNavigate('Contact')}
  />
)}
        {activeTab === 'About' && (
          <AboutPage
            onStartAssessment={handleStartAssessment}
            onViewInsights={() => handleNavigate('Insights')}
          />
        )}

        {activeTab === 'Contact' && (
          <ContactPage
            onStartAssessment={handleStartAssessment}
            onViewAbout={() => handleNavigate('About')}
          />
        )}

        {activeTab === 'Login' && (
          <LoginPage
            onNavigate={handleNavigate}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {activeTab === 'Register' && (
          <RegisterPage
            onNavigate={handleNavigate}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}