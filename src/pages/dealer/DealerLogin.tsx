import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Store, 
  Briefcase, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  ArrowRight,
  FileCheck
} from 'lucide-react';

export const DealerLogin: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, registerDealer, loginAsDemo } = useAuth();

  const [activeTab, setActiveTab] = useState<'login' | 'register'>(
    searchParams.get('tab') === 'register' ? 'register' : 'login'
  );

  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginError, setLoginError] = useState('');

  // Registration form
  const [businessName, setBusinessName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gstin, setGstin] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredPending, setRegisteredPending] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const success = await login(loginEmail, 'dealer');
    if (success) {
      navigate('/dealer/dashboard');
    } else {
      setLoginError('No dealer account found with this email. Please check your credentials or register your business.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !contactName.trim() || !email.trim() || !phone.trim() || !gstin.trim()) {
      alert('Please fill in all required dealership fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      await registerDealer({
        businessName,
        contactName,
        email,
        phone,
        gstin,
        city,
        address,
      });
      setRegisteredPending(true);
    } catch (err: any) {
      alert('Failed to submit application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-12 space-y-8">
      
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20">
          <Store className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
          Fine Nova Authorized Dealer Network
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Wholesale access for water treatment engineers, purifiers retail stores, and commercial contractors.
        </p>
      </div>

      {/* 1-Click Demo Accounts Switcher Pill */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-xs space-y-2">
        <span className="font-bold text-slate-500 dark:text-slate-400 block uppercase text-[10px] tracking-wider">
          Quick Reviewer Evaluation Logins:
        </span>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={async () => {
              await loginAsDemo('dealer-approved');
              navigate('/dealer/dashboard');
            }}
            className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-left transition flex items-center justify-between"
          >
            <span>Approved Dealer (Wholesale)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
          </button>

          <button
            type="button"
            onClick={async () => {
              await loginAsDemo('dealer-pending');
              navigate('/dealer/dashboard');
            }}
            className="p-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-left transition flex items-center justify-between"
          >
            <span>Pending Review Dealer</span>
            <Clock className="w-4 h-4 text-amber-200" />
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-800 p-6 sm:p-8 shadow-subtle space-y-6">
        
        {registeredPending ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto border border-amber-300">
              <Clock className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-charcoal-500 dark:text-white">
                Application Submitted for Admin Verification
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 leading-relaxed">
                Thank you, <strong className="text-charcoal-500 dark:text-white">{contactName}</strong>! Your dealership request for <strong>{businessName}</strong> (GSTIN: {gstin}) has been forwarded to the Fine Nova operations admin. Verification completes within 24 hours.
              </p>
            </div>
            <button
              onClick={() => navigate('/dealer/dashboard')}
              className="px-6 py-2.5 rounded-xl bg-navy-500 text-white text-xs font-bold hover:bg-navy-600 transition"
            >
              Go to Dealer Status Dashboard
            </button>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-navy-800 text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab('login')}
                className={`py-2 rounded-lg transition ${
                  activeTab === 'login'
                    ? 'bg-white dark:bg-navy-700 text-navy-500 dark:text-cyan-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Existing Dealer Login
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('register')}
                className={`py-2 rounded-lg transition ${
                  activeTab === 'register'
                    ? 'bg-white dark:bg-navy-700 text-navy-500 dark:text-cyan-400 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Apply for Dealership
              </button>
            </div>

            {/* Existing Dealer Login */}
            {activeTab === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                {loginError && (
                  <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs flex items-center gap-2 border border-rose-200">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                    Registered Business Email
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g. dealer@finenova.com"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-emerald-500"
                    required
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Hint: Use <code className="text-emerald-600 font-bold">dealer@finenova.com</code> for approved demo access.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition shadow-md shadow-emerald-600/20"
                >
                  Log In to Wholesale Portal
                </button>
              </form>
            )}

            {/* Dealer Application Form */}
            {activeTab === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Business / Agency / Shop Name *
                    </label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Apex Water Technologies LLP"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Contact Person Name *
                    </label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      GSTIN Number *
                    </label>
                    <input
                      type="text"
                      maxLength={15}
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value.toUpperCase())}
                      placeholder="e.g. 29ABCDE1234F1Z5"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs font-mono uppercase"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@agency.com"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Mobile / Phone *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98000 00000"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs font-mono"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                      City & Commercial Warehouse Address *
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Plot No, Industrial Estate / Market"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs mb-2"
                      required
                    />
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City (e.g. Pune, Jaipur, Ahmedabad)"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition shadow-md shadow-emerald-600/20"
                >
                  Submit Application for Admin Review
                </button>
              </form>
            )}
          </>
        )}

      </div>
    </div>
  );
};
