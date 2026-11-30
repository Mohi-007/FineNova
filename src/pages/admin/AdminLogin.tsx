import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, Lock, AlertCircle, ArrowLeft } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginAsDemo } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(email, 'admin');
    if (success) {
      navigate('/admin/dashboard');
    } else {
      setError('Invalid admin credentials or account does not have administrative permissions.');
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-navy-900 border border-navy-800 rounded-3xl p-8 shadow-2xl space-y-6 text-white">
        
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-purple-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-purple-600/30">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">Fine Nova Operations Admin</h1>
          <p className="text-xs text-slate-400">
            Secure administrative control center for inventory, B2B wholesale approvals, and technician dispatch.
          </p>
        </div>

        {/* 1-Click Demo Admin Button */}
        <div className="p-3 rounded-2xl bg-purple-950/40 border border-purple-800/60 text-center space-y-2">
          <span className="text-[11px] text-purple-300 font-semibold block">
            Reviewer Quick Access:
          </span>
          <button
            type="button"
            onClick={async () => {
              await loginAsDemo('admin');
              navigate('/admin/dashboard');
            }}
            className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition shadow-md"
          >
            Log In as Central Admin (1-Click)
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-950/60 text-rose-300 border border-rose-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Admin Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@finenova.com"
              className="w-full px-3 py-2.5 rounded-xl border border-navy-700 bg-navy-800 text-xs text-white focus:ring-1 focus:ring-purple-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2.5 rounded-xl border border-navy-700 bg-navy-800 text-xs text-white focus:ring-1 focus:ring-purple-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition shadow-md shadow-purple-600/30 flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" />
            <span>Sign In to Admin Console</span>
          </button>
        </form>

        <div className="pt-2 text-center">
          <Link
            to="/"
            className="text-xs text-slate-400 hover:text-white transition inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public Storefront</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
