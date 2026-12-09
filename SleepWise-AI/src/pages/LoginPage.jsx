import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function LoginPage({ onNavigate, onAuthSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    onAuthSuccess(data.user);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F7FBF9]">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-sm border border-emerald-100">
        <h1 className="text-3xl font-bold text-emerald-900 text-center">
          Welcome Back
        </h1>

        <p className="text-gray-500 text-center mt-2 mb-8">
          Sign in to your SleepWise AI account.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter your password"
            />
          </div>

          {message && (
            <p className="text-sm text-red-600">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-800 text-white py-3 rounded-xl font-semibold hover:bg-emerald-900 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{' '}
          <button
            onClick={() => onNavigate('Register')}
            className="text-emerald-800 font-semibold"
          >
            Create Account
          </button>
        </p>

        <button
          onClick={() => onNavigate('Home')}
          className="block mx-auto mt-5 text-sm text-gray-500"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

