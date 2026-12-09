import React, { useState } from 'react';
import { ArrowRight, Menu, X, LogOut, User } from 'lucide-react';

export default function Navbar({
  activeTab = 'Home',
  onNavigate,
  user,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

 const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'Assessment', id: 'assessment' },
  { name: 'Insights', id: 'insights' },
  { name: 'Contact', id: 'contact' },
  { name: 'About', id: 'about' },
];

  const handleNavClick = (name) => {
    if (onNavigate) {
      onNavigate(name);
    }
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-emerald-100/60 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div
            onClick={() => handleNavClick('Home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center shadow-sm group-hover:bg-brand-900 transition-colors">
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
                  fill="#0D5C46"
                  stroke="#34D399"
                  strokeWidth="1.5"
                />
                <path
                  d="M9 10h3.5L9.5 14h3"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.5 8h2.5L14 11h2"
                  stroke="#34D399"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span className="text-xl font-bold tracking-tight text-gray-900">
              Sleep<span className="text-brand-800">Wise</span>{' '}
              <span className="font-semibold text-gray-800">AI</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive =
                activeTab.toLowerCase() === item.name.toLowerCase();

              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.name)}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-brand-800 font-semibold'
                      : 'text-gray-600 hover:text-brand-800'
                  }`}
                >
                  {item.name}

                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-800 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Authentication Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-gray-600 flex items-center gap-2 max-w-[180px] truncate">
                  <User className="w-4 h-4 text-brand-800" />
                  {user.email}
                </span>

                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 border border-brand-800 text-brand-800 hover:bg-brand-50 text-sm font-semibold px-4 py-2.5 rounded-full transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavClick('Login')}
                  className="text-sm font-semibold text-brand-800 hover:text-brand-900 px-3 py-2"
                >
                  Login
                </button>

                <button
                  onClick={() => handleNavClick('Register')}
                  className="inline-flex items-center gap-2 bg-brand-800 hover:bg-brand-900 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition"
                >
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-brand-800 hover:bg-brand-50 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen
                ? <X className="w-6 h-6" />
                : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-b border-emerald-100 px-4 pt-2 pb-6 space-y-3">

          {navItems.map((item) => {
            const isActive =
              activeTab.toLowerCase() === item.name.toLowerCase();

            return (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.name)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-800 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-brand-800'
                }`}
              >
                {item.name}
              </button>
            );
          })}

          <div className="pt-3 border-t border-emerald-100">

            {user ? (
              <div className="space-y-3">
                <p className="text-sm text-gray-600 px-3 break-all">
                  Signed in as: {user.email}
                </p>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 border border-brand-800 text-brand-800 py-3 rounded-full font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  onClick={() => handleNavClick('Login')}
                  className="w-full text-brand-800 font-semibold py-3"
                >
                  Login
                </button>

                <button
                  onClick={() => handleNavClick('Register')}
                  className="w-full flex items-center justify-center gap-2 bg-brand-800 hover:bg-brand-900 text-white py-3 rounded-full font-semibold"
                >
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </header>
  );
}
