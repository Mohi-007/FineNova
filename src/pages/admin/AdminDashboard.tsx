import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { StorageAdapter } from '../../services/storageAdapter';
import { Order, ServiceBooking, UserProfile, Product } from '../../types';
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Wrench, 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Package,
  TrendingUp,
  Sparkles
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [services, setServices] = useState<ServiceBooking[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      const [ordList, srvList, usrList, prdList] = await Promise.all([
        StorageAdapter.getOrders(),
        StorageAdapter.getServices(),
        StorageAdapter.getUsers(),
        StorageAdapter.getProducts(),
      ]);
      setOrders(ordList);
      setServices(srvList);
      setUsers(usrList);
      setProducts(prdList);
      setLoading(false);
    };
    fetchAllData();
  }, []);

  const totalRevenue = orders.reduce((acc, o) => acc + o.grandTotal, 0);
  const pendingDealers = users.filter((u) => u.role === 'dealer' && u.dealerStatus === 'pending');
  const activeServices = services.filter((s) => s.status !== 'Completed' && s.status !== 'Cancelled');
  const lowStockProducts = products.filter((p) => p.stock < 15);

  return (
    <div className="space-y-8">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
            Operations & Commerce Dashboard
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Real-time telemetry across orders, B2B wholesale applications, service dispatch, and stock levels.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/marketing"
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Instagram Marketing</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Revenue */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Gross Revenue</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-navy-500 dark:text-cyan-400 font-mono">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <span className="text-[11px] text-emerald-600 font-medium">Retail + B2B Invoices</span>
        </div>

        {/* Total Orders */}
        <div className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-subtle space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Orders</span>
            <ShoppingBag className="w-4 h-4 text-water-500" />
          </div>
          <div className="text-2xl font-extrabold text-charcoal-500 dark:text-white">
            {orders.length}
          </div>
          <span className="text-[11px] text-water-600 font-medium">
            {orders.filter((o) => o.status === 'Processing').length} In Dispatch
          </span>
        </div>

        {/* Pending Dealers */}
        <Link
          to="/admin/dealers"
          className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 hover:border-amber-400 shadow-subtle transition space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Dealer Requests</span>
            <Users className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-600">
            {pendingDealers.length}
          </div>
          <span className="text-[11px] text-amber-600 font-semibold group-hover:underline flex items-center gap-1">
            <span>Action Required</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </Link>

        {/* Active Services */}
        <Link
          to="/admin/services"
          className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 hover:border-water-500 shadow-subtle transition space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Service Bookings</span>
            <Wrench className="w-4 h-4 text-water-500" />
          </div>
          <div className="text-2xl font-extrabold text-charcoal-500 dark:text-white">
            {activeServices.length}
          </div>
          <span className="text-[11px] text-water-600 font-semibold group-hover:underline flex items-center gap-1">
            <span>Technician Dispatch</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </Link>

        {/* Low Stock Alerts */}
        <Link
          to="/admin/products"
          className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 hover:border-rose-400 shadow-subtle transition space-y-2 group"
        >
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Low Stock SKUs</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-extrabold text-rose-600">
            {lowStockProducts.length}
          </div>
          <span className="text-[11px] text-rose-600 font-semibold group-hover:underline flex items-center gap-1">
            <span>Inspect Inventory</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </Link>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Orders List */}
        <div className="lg:col-span-8 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-4 shadow-subtle">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
            <h3 className="font-bold text-sm text-charcoal-500 dark:text-white">Recent Customer & Dealer Orders</h3>
            <Link to="/admin/orders" className="text-xs text-purple-600 dark:text-purple-400 font-semibold hover:underline">
              View All Orders
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-navy-800 overflow-x-auto">
            {orders.slice(0, 5).map((o) => (
              <div key={o.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-water-600 dark:text-cyan-400">{o.orderNumber}</span>
                    {o.isDealerOrder && (
                      <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                        B2B
                      </span>
                    )}
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                    {o.userName} • {o.items.length} items • {new Date(o.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="text-right flex items-center gap-3">
                  <div>
                    <span className="font-mono font-bold text-charcoal-500 dark:text-white">
                      ₹{o.grandTotal.toLocaleString('en-IN')}
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">{o.status}</span>
                  </div>
                  <Link
                    to="/admin/orders"
                    className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 hover:bg-slate-50 text-slate-500"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Dealers & Urgent Alerts */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-4 shadow-subtle">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <h3 className="font-bold text-sm text-charcoal-500 dark:text-white">Pending Dealer Approvals</h3>
              <Link to="/admin/dealers" className="text-xs text-amber-600 font-semibold hover:underline">
                Manage
              </Link>
            </div>

            {pendingDealers.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No pending dealer approvals.</p>
            ) : (
              <div className="space-y-3">
                {pendingDealers.map((d) => (
                  <div
                    key={d.id}
                    className="p-3.5 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50/60 dark:bg-amber-950/20 space-y-1.5 text-xs"
                  >
                    <div className="flex justify-between items-start">
                      <strong className="text-charcoal-500 dark:text-white font-bold">{d.dealerBusinessName}</strong>
                      <span className="px-1.5 py-0.5 rounded bg-amber-200 text-amber-800 font-bold text-[10px] uppercase">
                        Review
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                      GSTIN: {d.dealerGstin || 'Not provided'}
                    </p>
                    <Link
                      to="/admin/dealers"
                      className="inline-block pt-1 text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      Inspect Documentation & Approve →
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
