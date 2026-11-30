import React, { useState, useEffect } from 'react';
import { StorageAdapter } from '../../services/storageAdapter';
import { UserProfile, DealerStatus } from '../../types';
import { 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  ShieldCheck, 
  Building2, 
  Phone, 
  Mail, 
  MapPin,
  Search
} from 'lucide-react';

export const AdminDealers: React.FC = () => {
  const [dealers, setDealers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [search, setSearch] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  const fetchDealers = async () => {
    const users = await StorageAdapter.getUsers();
    setDealers(users.filter((u) => u.role === 'dealer'));
    setLoading(false);
  };

  useEffect(() => {
    fetchDealers();
  }, []);

  const handleUpdateStatus = async (dealerId: string, status: DealerStatus, businessName: string) => {
    await StorageAdapter.updateDealerStatus(dealerId, status);
    setActionSuccess(`Dealership status for "${businessName}" successfully updated to ${status.toUpperCase()}.`);
    setTimeout(() => setActionSuccess(''), 3000);
    await fetchDealers();
  };

  const filtered = dealers.filter((d) => {
    if (filter !== 'all' && d.dealerStatus !== filter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        (d.dealerBusinessName && d.dealerBusinessName.toLowerCase().includes(q)) ||
        d.displayName.toLowerCase().includes(q) ||
        d.email.toLowerCase().includes(q) ||
        (d.dealerGstin && d.dealerGstin.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-600" />
            <span>Wholesale Dealer Approvals</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Review GSTIN documentation, verify water purifier businesses, and authorize wholesale pricing tiers.
          </p>
        </div>
      </div>

      {actionSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span className="font-semibold">{actionSuccess}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search dealers by business name, contact person, or GSTIN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-xs"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>

        <div className="flex gap-1.5 w-full sm:w-auto">
          {['all', 'pending', 'approved', 'rejected'].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition ${
                filter === st
                  ? 'bg-purple-600 text-white'
                  : 'bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Dealers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((dealer) => {
          const isPending = dealer.dealerStatus === 'pending';
          const isApproved = dealer.dealerStatus === 'approved';

          return (
            <div
              key={dealer.id}
              className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 shadow-subtle space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center font-bold">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-charcoal-500 dark:text-white">
                        {dealer.dealerBusinessName || dealer.displayName}
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        Contact: {dealer.displayName}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                      isApproved
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 border-emerald-300'
                        : isPending
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400 border-amber-300'
                        : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-400 border-rose-300'
                    }`}
                  >
                    {dealer.dealerStatus || 'Pending'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-ice-50 dark:bg-navy-800/60 text-xs space-y-1.5 border border-slate-100 dark:border-navy-700">
                  <div className="flex justify-between">
                    <span className="text-slate-400">GSTIN / Trade Code:</span>
                    <span className="font-mono font-bold text-charcoal-500 dark:text-white">
                      {dealer.dealerGstin || 'Not submitted'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email:</span>
                    <span className="text-charcoal-500 dark:text-white">{dealer.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Phone:</span>
                    <span className="font-mono text-charcoal-500 dark:text-white">{dealer.phone || '+91 98000 00000'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">City / Hub:</span>
                    <span className="text-charcoal-500 dark:text-white">{dealer.dealerCity || 'Bengaluru'}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex gap-2 border-t border-slate-100 dark:border-navy-800">
                {!isApproved && (
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateStatus(
                        dealer.id,
                        'approved',
                        dealer.dealerBusinessName || dealer.displayName
                      )
                    }
                    className="flex-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Approve Wholesale Access</span>
                  </button>
                )}

                {dealer.dealerStatus !== 'rejected' && (
                  <button
                    type="button"
                    onClick={() =>
                      handleUpdateStatus(
                        dealer.id,
                        'rejected',
                        dealer.dealerBusinessName || dealer.displayName
                      )
                    }
                    className="px-4 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition flex items-center justify-center gap-1"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Reject</span>
                  </button>
                )}

                {isApproved && (
                  <div className="flex-1 py-1.5 text-center text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center justify-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Active Wholesale Partner</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
