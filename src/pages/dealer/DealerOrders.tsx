import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { StorageAdapter } from '../../services/storageAdapter';
import { Order } from '../../types';
import { 
  Package, 
  FileText, 
  Truck, 
  CheckCircle2, 
  Calendar, 
  Building2, 
  ArrowLeft,
  Printer,
  X
} from 'lucide-react';

export const DealerOrders: React.FC = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeInvoice, setActiveInvoice] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (user) {
        const list = await StorageAdapter.getOrdersByUserId(user.id);
        setOrders(list.filter((o) => o.isDealerOrder));
      }
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <Link to="/dealer/dashboard" className="hover:text-emerald-600 flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Dealer Dashboard</span>
            </Link>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
            Wholesale B2B Purchase Orders
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            View commercial invoices with GSTIN input credit and surface freight consignment tracking.
          </p>
        </div>

        <Link
          to="/dealer/products"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition self-start sm:self-auto"
        >
          Place New Bulk Order
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-40 rounded-2xl bg-slate-100 dark:bg-navy-800 animate-pulse"></div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-12 text-center space-y-4">
          <Package className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-charcoal-500 dark:text-white">No Wholesale Orders Placed Yet</h3>
          <p className="text-xs text-slate-400">Your bulk purchase orders and tax invoices will appear here.</p>
          <Link
            to="/dealer/products"
            className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
          >
            Browse Wholesale Catalog
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 shadow-subtle space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold text-sm">
                    PO
                  </div>
                  <div>
                    <span className="font-mono font-bold text-sm text-water-600 dark:text-cyan-400">
                      {order.orderNumber}
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Placed: {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} Product Lines
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-cyan-400 border border-sky-300 uppercase">
                    {order.status}
                  </span>
                  <button
                    onClick={() => setActiveInvoice(order)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-navy-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <FileText className="w-3.5 h-3.5 text-emerald-600" />
                    <span>B2B GST Invoice</span>
                  </button>
                </div>
              </div>

              {/* Items Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {order.items.map((it, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-ice-50 dark:bg-navy-800 flex items-center gap-3 text-xs"
                  >
                    <img src={it.image} alt={it.name} className="w-10 h-10 object-contain rounded bg-white p-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-charcoal-500 dark:text-white truncate">{it.name}</p>
                      <p className="text-[11px] text-slate-400">
                        {it.quantity} units @ ₹{it.unitPrice.toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom details */}
              <div className="pt-2 flex flex-wrap items-center justify-between text-xs text-slate-500 border-t border-slate-100 dark:border-navy-800 gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-water-500" />
                    <span>Freight Carrier: {order.carrier || 'Delhivery Surface'}</span>
                  </span>
                  {order.trackingNumber && (
                    <span className="font-mono text-charcoal-500 dark:text-white font-bold">
                      AWB: {order.trackingNumber}
                    </span>
                  )}
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-400">Invoice Total (Incl. GST):</span>{' '}
                  <strong className="text-sm font-extrabold text-navy-500 dark:text-cyan-400 font-mono">
                    ₹{order.grandTotal.toLocaleString('en-IN')}
                  </strong>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Invoice Modal */}
      {activeInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-2xl w-full border border-slate-200 dark:border-navy-700 shadow-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 dark:border-navy-800">
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-navy-500 dark:text-white">
                  FINE <span className="text-water-500">NOVA</span>
                </span>
                <p className="text-[11px] text-slate-400">
                  Commercial B2B Tax Invoice • GSTIN: 29AABCF9871P1Z8
                </p>
              </div>
              <button onClick={() => setActiveInvoice(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-ice-50 dark:bg-navy-800 space-y-1">
                <strong className="text-slate-400 uppercase text-[10px] block">Bill-To Dealer:</strong>
                <p className="font-bold text-charcoal-500 dark:text-white">{activeInvoice.dealerBusinessName || activeInvoice.userName}</p>
                <p className="font-mono text-emerald-600 font-bold">GSTIN: {activeInvoice.dealerGstin || '29ABCDE1234F1Z5'}</p>
              </div>
              <div className="p-3 rounded-xl bg-ice-50 dark:bg-navy-800 space-y-1">
                <strong className="text-slate-400 uppercase text-[10px] block">PO Details:</strong>
                <p className="font-mono font-bold text-charcoal-500 dark:text-white">{activeInvoice.orderNumber}</p>
                <p className="text-slate-400">Date: {new Date(activeInvoice.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="border border-slate-200 dark:border-navy-800 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-navy-800 text-slate-500">
                  <tr>
                    <th className="py-2 px-3">Item</th>
                    <th className="py-2 px-3 text-center">MOQ / Units</th>
                    <th className="py-2 px-3 text-right">Wholesale Rate</th>
                    <th className="py-2 px-3 text-right">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                  {activeInvoice.items.map((it, idx) => (
                    <tr key={idx}>
                      <td className="py-2 px-3 font-semibold">{it.name}</td>
                      <td className="py-2 px-3 text-center font-mono">{it.quantity}</td>
                      <td className="py-2 px-3 text-right font-mono">₹{it.unitPrice.toLocaleString('en-IN')}</td>
                      <td className="py-2 px-3 text-right font-mono font-bold">₹{it.totalPrice.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-navy-800">
              <div className="text-xs">
                <span className="text-slate-400">Total B2B Amount (Inclusive of 18% GST):</span>{' '}
                <strong className="text-base font-extrabold text-emerald-600 font-mono">
                  ₹{activeInvoice.grandTotal.toLocaleString('en-IN')}
                </strong>
              </div>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print GST Invoice</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
