import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, User, Store, Clock, ChevronDown, CheckCircle2 } from 'lucide-react';

export const DemoAccountBanner: React.FC = () => {
  const { user, role, dealerStatus, loginAsDemo } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-navy-900 border-b border-navy-800 text-white text-xs py-1.5 px-4 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-water-500/20 text-cyan-400 font-semibold border border-water-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            Demo Switcher
          </span>
          <span className="hidden sm:inline text-slate-300">
            Active Role: <strong className="text-white capitalize">{role}</strong>
            {role === 'dealer' && (
              <span className={`ml-1.5 px-1.5 py-0.2 rounded text-[10px] uppercase font-bold ${
                dealerStatus === 'approved' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}>
                {dealerStatus}
              </span>
            )}
            <span className="text-slate-400 ml-1">({user?.displayName || user?.email})</span>
          </span>
        </div>

        <div className="relative">
          <div className="hidden md:flex items-center gap-1.5">
            <button
              onClick={() => loginAsDemo('customer')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1 font-medium ${
                role === 'customer'
                  ? 'bg-water-500 text-white font-semibold'
                  : 'bg-navy-800 text-slate-300 hover:bg-navy-700 hover:text-white'
              }`}
              title="Test Customer shopping experience with retail pricing"
            >
              <User className="w-3 h-3" />
              Customer
            </button>

            <button
              onClick={() => loginAsDemo('dealer-approved')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1 font-medium ${
                role === 'dealer' && dealerStatus === 'approved'
                  ? 'bg-emerald-600 text-white font-semibold'
                  : 'bg-navy-800 text-slate-300 hover:bg-navy-700 hover:text-white'
              }`}
              title="Test Wholesale Dealer with wholesale prices and MOQ enforcement"
            >
              <Store className="w-3 h-3" />
              Approved Dealer (Wholesale)
            </button>

            <button
              onClick={() => loginAsDemo('dealer-pending')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1 font-medium ${
                role === 'dealer' && dealerStatus === 'pending'
                  ? 'bg-amber-600 text-white font-semibold'
                  : 'bg-navy-800 text-slate-300 hover:bg-navy-700 hover:text-white'
              }`}
              title="Test Pending Dealer waiting for Admin approval"
            >
              <Clock className="w-3 h-3" />
              Pending Dealer
            </button>

            <button
              onClick={() => loginAsDemo('admin')}
              className={`px-2.5 py-1 rounded transition flex items-center gap-1 font-medium ${
                role === 'admin'
                  ? 'bg-purple-600 text-white font-semibold'
                  : 'bg-navy-800 text-slate-300 hover:bg-navy-700 hover:text-white'
              }`}
              title="Test Admin dashboard with full order, product & dealer controls"
            >
              <ShieldCheck className="w-3 h-3" />
              Admin
            </button>
          </div>

          {/* Mobile Dropdown toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-navy-800 text-slate-200 px-2.5 py-1 rounded flex items-center gap-1 text-xs"
            >
              <span>Switch Role</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {isOpen && (
              <div className="absolute right-0 mt-1 w-52 bg-navy-800 border border-navy-700 rounded-lg shadow-xl p-1 z-50">
                <button
                  onClick={() => { loginAsDemo('customer'); setIsOpen(false); }}
                  className="w-full text-left px-3 py-1.5 rounded text-slate-200 hover:bg-navy-700 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2"><User className="w-3.5 h-3.5" /> Customer</span>
                  {role === 'customer' && <CheckCircle2 className="w-3.5 h-3.5 text-water-400" />}
                </button>
                <button
                  onClick={() => { loginAsDemo('dealer-approved'); setIsOpen(false); }}
                  className="w-full text-left px-3 py-1.5 rounded text-slate-200 hover:bg-navy-700 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2"><Store className="w-3.5 h-3.5 text-emerald-400" /> Dealer (Approved)</span>
                  {role === 'dealer' && dealerStatus === 'approved' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </button>
                <button
                  onClick={() => { loginAsDemo('dealer-pending'); setIsOpen(false); }}
                  className="w-full text-left px-3 py-1.5 rounded text-slate-200 hover:bg-navy-700 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-amber-400" /> Dealer (Pending)</span>
                  {role === 'dealer' && dealerStatus === 'pending' && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />}
                </button>
                <button
                  onClick={() => { loginAsDemo('admin'); setIsOpen(false); }}
                  className="w-full text-left px-3 py-1.5 rounded text-slate-200 hover:bg-navy-700 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2"><ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Admin</span>
                  {role === 'admin' && <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
