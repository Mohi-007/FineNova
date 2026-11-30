import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { StorageAdapter } from '../../services/storageAdapter';
import { Order } from '../../types';
import { 
  Store, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Package, 
  DollarSign, 
  FileText, 
  ShoppingBag, 
  ArrowRight,
  TrendingUp,
  Truck,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

export const DealerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, role, dealerStatus } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDealerOrders = async () => {
      if (user) {
        const list = await StorageAdapter.getOrdersByUserId(user.id);
        setOrders(list.filter((o) => o.isDealerOrder));
      }
      setLoading(false);
    };
    fetchDealerOrders();
  }, [user]);

  // If user is not dealer, redirect to dealer login
  if (role !== 'dealer') {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
        <h2 className="text-xl font-bold">Wholesale Dealer Portal Access</h2>
        <p className="text-xs text-slate-500">Please sign in with your registered dealer account.</p>
        <Link
          to="/dealer/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
        >
          Go to Dealer Login
        </Link>
      </div>
    );
  }

  // Pending Status View
  if (dealerStatus === 'pending') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <div className="bg-white dark:bg-navy-900 rounded-3xl border border-amber-300 dark:border-amber-800 p-8 shadow-subtle space-y-5 text-center">
          <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-600 flex items-center justify-center mx-auto border border-amber-300">
            <Clock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
              Verification Pending Review
            </span>
            <h1 className="text-2xl font-extrabold text-charcoal-500 dark:text-white">
              Application Under Review
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
              Welcome, <strong className="text-charcoal-500 dark:text-white">{user?.dealerBusinessName || user?.displayName || 'Dealer'}</strong>. Your wholesale dealership request is currently being reviewed by the Fine Nova central administrative desk.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-ice-50 dark:bg-navy-800 text-xs text-left max-w-md mx-auto space-y-1.5 border border-slate-200 dark:border-navy-700">
            <div className="flex justify-between">
              <span className="text-slate-400">Business Name:</span>
              <span className="font-bold text-charcoal-500 dark:text-white">{user?.dealerBusinessName || 'AquaTech Water Solutions'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Submitted GSTIN:</span>
              <span className="font-mono font-bold text-charcoal-500 dark:text-white">{user?.dealerGstin || 'Pending Input'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Review SLA:</span>
              <span className="font-semibold text-emerald-600">Within 24 Hours</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://api.whatsapp.com/send?phone=919800011223&text=Hi%20Fine%20Nova,%20checking%20status%20of%20my%20dealer%20application."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contact Dealer Support Desk</span>
            </a>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-xs font-semibold hover:bg-slate-50"
            >
              Return to Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Rejected Status View
  if (dealerStatus === 'rejected') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <div className="bg-white dark:bg-navy-900 rounded-3xl border border-rose-300 dark:border-rose-800 p-8 shadow-subtle space-y-5 text-center">
          <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-charcoal-500 dark:text-white">
              Application Not Approved
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Your dealership application could not be verified due to incomplete trade licensing or invalid GSTIN documentation.
            </p>
          </div>
          <Link
            to="/dealer/login?tab=register"
            className="inline-block px-5 py-2.5 rounded-xl bg-navy-500 text-white font-bold text-xs"
          >
            Re-Submit Documentation
          </Link>
        </div>
      </div>
    );
  }

  // Approved Dealer Dashboard
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Dealer Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-navy-900 to-navy-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authorized Fine Nova Dealer • Tier-1 Wholesale Active</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {user?.dealerBusinessName || user?.displayName || 'AquaTech Water Solutions'}
          </h1>
          <p className="text-xs text-slate-300 font-mono">
            GSTIN: {user?.dealerGstin || '29ABCDE1234F1Z5'} • Location: {user?.dealerCity || 'Bengaluru'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/dealer/products"
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition shadow-md shadow-emerald-600/30 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Wholesale Stock</span>
          </Link>
          <Link
            to="/dealer/orders"
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition border border-white/20"
          >
            B2B Invoices
          </Link>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 space-y-2 shadow-subtle">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Wholesale Orders</span>
            <Package className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-charcoal-500 dark:text-white">
            {orders.length}
          </div>
          <span className="text-[11px] text-emerald-600 font-medium">All consignments verified</span>
        </div>

        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 space-y-2 shadow-subtle">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Wholesale Volume</span>
            <DollarSign className="w-4 h-4 text-water-500" />
          </div>
          <div className="text-2xl font-extrabold text-charcoal-500 dark:text-white font-mono">
            ₹{orders.reduce((acc, o) => acc + o.grandTotal, 0).toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-water-600 font-medium">Commercial billing</span>
        </div>

        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 space-y-2 shadow-subtle">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Credit Line</span>
            <TrendingUp className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-extrabold text-charcoal-500 dark:text-white font-mono">
            ₹1,50,000
          </div>
          <span className="text-[11px] text-purple-600 font-medium">30-day net credit cycle</span>
        </div>

        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-5 space-y-2 shadow-subtle">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Average Margin</span>
            <Store className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-extrabold text-charcoal-500 dark:text-white">
            35% - 45%
          </div>
          <span className="text-[11px] text-cyan-500 font-medium">Below retail MRP</span>
        </div>
      </div>

      {/* Quick Action Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/dealer/products"
          className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 hover:border-emerald-500/60 shadow-subtle hover:shadow-card transition group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mb-3">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-charcoal-500 dark:text-white group-hover:text-emerald-600 transition">
            Browse Wholesale Catalog
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Access 50+ seeded purifiers, pumps & filter cartridges with MOQ bulk quantity increments.
          </p>
        </Link>

        <Link
          to="/dealer/orders"
          className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 hover:border-emerald-500/60 shadow-subtle hover:shadow-card transition group"
        >
          <div className="w-10 h-10 rounded-xl bg-water-50 dark:bg-water-950/40 text-water-600 flex items-center justify-center mb-3">
            <FileText className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-charcoal-500 dark:text-white group-hover:text-water-600 transition">
            B2B Tax Invoices & Dispatches
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Download GST-compliant tax invoices, track consignment AWB, and view purchase history.
          </p>
        </Link>

        <a
          href="https://api.whatsapp.com/send?phone=919800011223&text=Hi%20Fine%20Nova%20B2B%20Desk,%20inquiry%20regarding%20bulk%20container%20pricing."
          target="_blank"
          rel="noopener noreferrer"
          className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 hover:border-emerald-500/60 shadow-subtle hover:shadow-card transition group"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center mb-3">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-charcoal-500 dark:text-white group-hover:text-purple-600 transition">
            Direct B2B Procurement Desk
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            WhatsApp or phone assistance for institutional, container-load, or custom OEM inquiries.
          </p>
        </a>
      </div>

    </div>
  );
};
