import React, { useState } from 'react';
import { Crown, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

interface SplashAuthProps {
  onLoginSuccess: () => void;
}

export const SplashAuth: React.FC<SplashAuthProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div className="min-h-full bg-black text-white p-6 flex flex-col justify-between relative overflow-hidden animate-fadeIn">
      {/* Ambient Purple Glows */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#7B2EFF]/25 blur-[90px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#5A1FCC]/25 blur-[90px] pointer-events-none" />

      {/* Hero Logo Section */}
      <div className="relative z-10 pt-8 flex flex-col items-center text-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#7B2EFF] to-[#5A1FCC] flex items-center justify-center shadow-[0_0_45px_rgba(123,46,255,0.65)] border border-purple-300/30 mb-5">
          <Crown size={40} className="text-white" strokeWidth={2.2} />
        </div>

        <h1 className="font-['Space_Grotesk'] text-[26px] leading-tight font-extrabold tracking-tight text-white">
          AIsian Finance Manager
        </h1>
        <p className="text-sm text-purple-300/90 mt-1.5 font-medium">
          Spend wisely. The Boss is watching.
        </p>

        <div className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7B2EFF]/15 border border-[#7B2EFF]/35 text-[11px] text-purple-200">
          <Sparkles size={12} className="text-purple-400" />
          <span>4 Family Mentors • Gamified Wallet</span>
        </div>
      </div>

      {/* Login / Sign Up Card */}
      <div className="relative z-10 mt-6 bg-white/[0.04] border border-purple-500/25 rounded-3xl p-5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
        {/* Login / Sign Up Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-black/60 border border-white/10 mb-4">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-2 rounded-xl text-xs font-['Space_Grotesk'] font-bold transition cursor-pointer ${
              mode === 'login'
                ? 'bg-[#7B2EFF] text-white shadow-[0_0_16px_rgba(123,46,255,0.45)]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`py-2 rounded-xl text-xs font-['Space_Grotesk'] font-bold transition cursor-pointer ${
              mode === 'signup'
                ? 'bg-[#7B2EFF] text-white shadow-[0_0_16px_rgba(123,46,255,0.45)]'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        <h2 className="font-['Space_Grotesk'] text-lg font-bold text-white">
          {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
        </h2>
        <p className="text-xs text-neutral-400 mt-0.5 mb-4">
          {mode === 'login'
            ? 'Sign in to unlock your wallet & mentor dashboard'
            : 'Start tracking smarter with your family mentor'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'signup' && (
            <div>
              <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">
                Full Name
              </label>
              <div className="flex items-center gap-2.5 bg-black/60 border border-white/10 focus-within:border-[#7B2EFF] rounded-2xl px-3.5 py-2.5 transition">
                <User size={16} className="text-neutral-500 shrink-0" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">
              Email Address
            </label>
            <div className="flex items-center gap-2.5 bg-black/60 border border-white/10 focus-within:border-[#7B2EFF] rounded-2xl px-3.5 py-2.5 transition">
              <Mail size={16} className="text-neutral-500 shrink-0" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@aisianfinance.app"
                className="w-full bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">
              Password
            </label>
            <div className="flex items-center gap-2.5 bg-black/60 border border-white/10 focus-within:border-[#7B2EFF] rounded-2xl px-3.5 py-2.5 transition">
              <Lock size={16} className="text-neutral-500 shrink-0" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-white placeholder-neutral-600 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7B2EFF] to-[#5A1FCC] hover:brightness-110 active:scale-[0.99] text-white font-['Space_Grotesk'] font-bold text-sm shadow-[0_0_25px_rgba(123,46,255,0.45)] flex items-center justify-center gap-2 transition cursor-pointer mt-1"
          >
            <span>{mode === 'login' ? 'Sign In to Wallet' : 'Create Account & Start'}</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <div className="flex items-center gap-3 my-3.5">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-[10px] uppercase tracking-widest text-neutral-500">or</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <button
          type="button"
          onClick={onLoginSuccess}
          className="w-full py-3 rounded-2xl bg-white text-black hover:bg-neutral-100 active:scale-[0.99] font-semibold text-sm flex items-center justify-center gap-2.5 transition cursor-pointer"
        >
          <span className="font-['Space_Grotesk'] font-extrabold text-base text-[#7B2EFF]">G</span>
          <span>Continue with Google</span>
        </button>

        <button
          type="button"
          onClick={onLoginSuccess}
          className="w-full mt-2.5 py-2.5 rounded-2xl bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 text-purple-300 text-xs font-semibold transition cursor-pointer"
        >
          Quick Start Onboarding
        </button>
      </div>

      {/* Footer Disclaimer */}
      <p className="relative z-10 text-center text-[10px] text-neutral-600 pt-4">
        Protected by AIsian Finance Manager • Demo wallet ready
      </p>
    </div>
  );
};
