import React, { useState } from 'react';
import { X, Lock, Mail, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { Logo } from './Logo';
import { motion, AnimatePresence } from 'motion/react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [role, setRole] = useState<'learner' | 'corporate'>('learner');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedIn(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden my-8 border border-slate-200"
        >
          <div className="p-6 sm:p-8">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <Logo size="md" className="justify-center mb-3" />
              <h2 className="text-xl font-bold text-[#0F172A]">
                Sign in to LMS Portal
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Access your enrolled courses, certificates and team learning reports
              </p>
            </div>

            {loggedIn ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                <h3 className="text-lg font-bold text-slate-900">Welcome Back!</h3>
                <p className="text-xs text-slate-600">Redirecting to your active dashboard...</p>
                <button
                  onClick={() => {
                    setLoggedIn(false);
                    onClose();
                  }}
                  className="px-6 py-2 rounded-lg bg-[#F08B34] text-white text-xs font-bold"
                >
                  Continue to LMS Dashboard
                </button>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                {/* Role Switcher */}
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setRole('learner')}
                    className={`py-2 rounded-md transition-all ${
                      role === 'learner' ? 'bg-white text-[#F08B34] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Individual Learner
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('corporate')}
                    className={`py-2 rounded-md transition-all ${
                      role === 'corporate' ? 'bg-white text-[#F08B34] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Corporate Admin
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder={role === 'corporate' ? 'admin@company.com' : 'learner@email.com'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F08B34]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
                    <input type="checkbox" className="accent-[#F08B34] rounded" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="text-[#F08B34] font-semibold hover:underline">
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#F08B34] text-white font-bold text-sm shadow-md hover:bg-[#D9741E] transition-colors flex items-center justify-center gap-2"
                >
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
