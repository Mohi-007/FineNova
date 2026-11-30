import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Share2, 
  Copy, 
  Check, 
  Gift, 
  Award, 
  ShieldCheck, 
  Store, 
  LogOut,
  Edit2
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Profile: React.FC = () => {
  const { user, role, dealerStatus, logout, updateProfile } = useAuth();
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.displayName || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');

  const referralCode = user?.referralCode || 'NOVA-VERMA-849';
  const referralLink = `${window.location.origin}/?ref=${referralCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ displayName: editName, phone: editPhone });
    setIsEditing(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Profile Header Card */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-800 p-6 sm:p-8 shadow-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-water-500 to-navy-500 text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-water-500/20">
            {user?.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-navy-500 dark:text-white">
                {user?.displayName || 'Registered User'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-water-50 dark:bg-navy-800 text-water-600 dark:text-cyan-400 border border-water-200 dark:border-water-800">
                {role}
              </span>
              {role === 'dealer' && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  dealerStatus === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {dealerStatus}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">{user?.phone || '+91 98765 43210'}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-stretch sm:self-auto">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800 text-xs font-semibold text-charcoal-500 dark:text-slate-200 flex items-center justify-center gap-1.5 transition"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
          </button>

          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Edit Form Modal/Dropdown */}
      {isEditing && (
        <form onSubmit={handleSaveProfile} className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-charcoal-500 dark:text-white">Update Contact Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Display Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number</label>
              <input
                type="tel"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-water-500 text-white text-xs font-bold hover:bg-water-600 transition"
          >
            Save Changes
          </button>
        </form>
      )}

      {/* Referral Rewards Program Card */}
      <div className="bg-gradient-to-br from-navy-900 via-navy-950 to-charcoal-800 text-white rounded-3xl p-6 sm:p-8 border border-navy-800 space-y-6 relative overflow-hidden shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/30">
              <Gift className="w-3.5 h-3.5" />
              <span>Fine Nova Referral Program</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-2">
              Share Pure Water. Earn ₹500 on Every Referral.
            </h2>
            <p className="text-xs text-slate-300 max-w-lg leading-relaxed">
              Give your friends ₹500 off their first water purifier order. When they install their Fine Nova unit, you receive ₹500 store credits automatically.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-navy-800/80 border border-navy-700 text-center min-w-[160px]">
            <span className="text-xs text-slate-400 block">Total Referral Earnings</span>
            <span className="text-2xl font-extrabold text-cyan-400 font-mono">
              ₹{(user?.referralEarnings || 1500).toLocaleString('en-IN')}
            </span>
            <span className="text-[10px] text-emerald-400 block font-semibold mt-0.5">
              3 Friends Successfully Installed
            </span>
          </div>
        </div>

        {/* Shareable Link Box */}
        <div className="p-4 rounded-2xl bg-navy-800/60 border border-navy-700 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Share2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs text-slate-300">Your Unique Referral Code:</span>
            <code className="px-2.5 py-1 rounded-lg bg-navy-900 font-mono text-cyan-300 font-bold text-xs border border-navy-700">
              {referralCode}
            </code>
          </div>

          <button
            onClick={handleCopyLink}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-xs transition flex items-center justify-center gap-2 shadow-md shadow-water-500/25 shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Referral Invite Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Saved Addresses Section */}
      <div className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-800 p-6 sm:p-8 space-y-4 shadow-subtle">
        <h3 className="font-extrabold text-base text-navy-500 dark:text-white border-b border-slate-100 dark:border-navy-800 pb-3 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-water-500" />
          <span>Saved Delivery & Service Addresses</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(user?.savedAddresses || []).map((addr) => (
            <div
              key={addr.id}
              className="p-4 rounded-2xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800/80 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-charcoal-500 dark:text-white">{addr.name}</span>
                {addr.isDefault && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-water-100 text-water-800 dark:bg-water-950 dark:text-cyan-400">
                    Primary Default
                  </span>
                )}
              </div>
              <p className="text-slate-600 dark:text-slate-300">{addr.street}</p>
              <p className="text-slate-500 dark:text-slate-400">
                {addr.city}, {addr.state} - {addr.pincode}
              </p>
              <p className="text-slate-400 font-mono text-[11px]">Phone: {addr.phone}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
