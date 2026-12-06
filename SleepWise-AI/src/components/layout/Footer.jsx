import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-white border-t border-emerald-100/80 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Mission */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-800 flex items-center justify-center text-white text-xs font-bold">
              zZ
            </div>
            <span className="text-base font-bold text-gray-900">
              Sleep<span className="text-brand-800">Wise</span> AI
            </span>
            <span className="hidden sm:inline text-xs text-gray-400">|</span>
            <span className="hidden sm:inline text-xs text-gray-500">
              AI-Powered Sleep Pattern Analysis for University Students
            </span>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6 text-xs text-gray-500">
            <button onClick={() => onNavigate && onNavigate('Home')} className="hover:text-brand-800 transition">Home</button>
            <button onClick={() => onNavigate && onNavigate('Assessment')} className="hover:text-brand-800 transition">Assessment</button>
            <button onClick={() => onNavigate && onNavigate('Insights')} className="hover:text-brand-800 transition">Insights</button>
            <button onClick={() => onNavigate && onNavigate('About')} className="hover:text-brand-800 transition">About</button>
            <button onClick={() => onNavigate && onNavigate('Contact')} className="hover:text-brand-800 transition">Contact</button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} SleepWise AI. All rights reserved.</p>
          <p className="text-[11px] text-gray-400">
            Notice: Educational tool for university students. Not a clinical diagnostic substitute.
          </p>
        </div>
      </div>
    </footer>
  );
}
