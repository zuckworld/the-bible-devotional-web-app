import React, { useState } from 'react';
import { ArrowLeft, LogIn, LogOut, ShieldCheck, UserCheck, UserPlus } from 'lucide-react';
import { useAppState } from '../contexts/AppStateContext';

export default function AuthView({ onBack }: { onBack: () => void }) {
  const { isDarkMode, session, signInAccount, registerAccount, continueAsGuest, logout } = useAppState();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'signin') {
      const res = signInAccount(email, password);
      if (!res.ok) setError(res.error || 'Unable to sign in');
      else onBack();
    } else {
      const res = registerAccount(name, email, password);
      if (!res.ok) setError(res.error || 'Unable to create account');
      else onBack();
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold ${
            isDarkMode ? 'text-[#A7B9FF] hover:bg-slate-800' : 'text-[#0B1F4D] hover:bg-slate-100'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <h1 className="text-lg font-extrabold">Account &amp; Guest Mode</h1>
      </div>

      {session.mode === 'authenticated' && session.user ? (
        <div
          className={`rounded-2xl border p-5 space-y-4 ${
            isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-full flex items-center justify-center ${
                isDarkMode ? 'bg-[#1B2A45] text-[#A7B9FF]' : 'bg-[#EAF0FF] text-[#0B1F4D]'
              }`}
            >
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-base font-extrabold">{session.user.name}</p>
              <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{session.user.email}</p>
            </div>
          </div>

          <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Your bookmarks, highlights, Bible notes, reading progress, theme preferences, and prayer journal are
            customized for this profile on this browser.
          </p>

          <button
            type="button"
            onClick={() => {
              logout();
              onBack();
            }}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-red-500/40 text-red-500 text-sm font-semibold hover:bg-red-500/10"
          >
            <LogOut className="w-4 h-4" />
            Sign Out &amp; Switch to Guest Mode
          </button>
        </div>
      ) : (
        <div
          className={`rounded-2xl border p-5 space-y-4 ${
            isDarkMode ? 'bg-[#111827] border-[#243041]' : 'bg-white border-[#E5E7EB]'
          }`}
        >
          <div className="flex gap-2 p-1 rounded-xl bg-slate-100 dark:bg-[#0B1220]">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setError('');
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                mode === 'signin'
                  ? isDarkMode
                    ? 'bg-[#1B2A45] text-[#A7B9FF]'
                    : 'bg-white text-[#0B1F4D] shadow-sm'
                  : 'opacity-65'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition ${
                mode === 'register'
                  ? isDarkMode
                    ? 'bg-[#1B2A45] text-[#A7B9FF]'
                    : 'bg-white text-[#0B1F4D] shadow-sm'
                  : 'opacity-65'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'register' ? (
              <div>
                <label className="block text-xs font-bold mb-1 opacity-75">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
                    isDarkMode
                      ? 'bg-[#0B1220] border-[#243041] text-white focus:ring-[#A7B9FF]'
                      : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900 focus:ring-[#0B1F4D]'
                  }`}
                />
              </div>
            ) : null}

            <div>
              <label className="block text-xs font-bold mb-1 opacity-75">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
                  isDarkMode
                    ? 'bg-[#0B1220] border-[#243041] text-white focus:ring-[#A7B9FF]'
                    : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900 focus:ring-[#0B1F4D]'
                }`}
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1 opacity-75">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 ${
                  isDarkMode
                    ? 'bg-[#0B1220] border-[#243041] text-white focus:ring-[#A7B9FF]'
                    : 'bg-[#F8FAFC] border-[#E5E7EB] text-slate-900 focus:ring-[#0B1F4D]'
                }`}
              />
            </div>

            {error ? <p className="text-xs font-semibold text-red-500">{error}</p> : null}

            <button
              type="submit"
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold ${
                isDarkMode ? 'bg-[#A7B9FF] text-[#09111F]' : 'bg-[#0B1F4D] text-white'
              }`}
            >
              {mode === 'signin' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
              {mode === 'signin' ? 'Sign In' : 'Create Personalized Profile'}
            </button>
          </form>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                continueAsGuest();
                onBack();
              }}
              className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-semibold ${
                isDarkMode
                  ? 'border-[#243041] text-slate-200 hover:bg-[#172334]'
                  : 'border-[#E5E7EB] text-[#0B1F4D] hover:bg-slate-50'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Continue as Guest (No Login Needed)
            </button>
            <p className={`text-[11px] text-center ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Profiles and preferences are stored locally in your browser so you can switch between Guest Mode and
              personal accounts anytime.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
