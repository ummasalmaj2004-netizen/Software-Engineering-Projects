import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AssessmentPage from './pages/AssessmentPage';
import InsightsPage from './pages/InsightsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleNavigate = (tab) => {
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
      showToast('SleepWise AI analyzes sleep duration, consistency, caffeine & stress using SVM classification.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FBF9] text-gray-800 flex flex-col font-sans selection:bg-brand-100 selection:text-brand-900">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 right-6 z-50 bg-brand-900 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium border border-brand-700/50 flex items-center gap-3 animate-fade-in transition-all">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation matching mockup */}
      <Navbar activeTab={activeTab} onNavigate={handleNavigate} />

      {/* Main Content Area */}
      <div className="flex-1">
        {activeTab === 'Home' && (
          <HomePage 
            onStartAssessment={handleStartAssessment}
            onLearnMore={handleLearnMore}
          />
        )}

        {activeTab === 'Assessment' && (
          <AssessmentPage onReturnHome={() => handleNavigate('Home')} />
        )}

        {activeTab === 'Insights' && (
          <InsightsPage onStartAssessment={handleStartAssessment} />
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
      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
