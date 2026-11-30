import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { StorageAdapter } from '../services/storageAdapter';
import { Order, OrderStatus } from '../types';
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  FileText, 
  ArrowRight, 
  X, 
  Printer, 
  MapPin,
  Calendar,
  AlertCircle
} from 'lucide-react';

export const Orders: React.FC = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<Order | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      if (user) {
        // Fetch orders for current user or all if admin
        const list = user.role === 'admin' 
          ? await StorageAdapter.getOrders()
          : await StorageAdapter.getOrdersByUserId(user.id);
        setOrders(list);
      }
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 border-emerald-300';
      case 'Shipped':
        return 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-cyan-400 border-sky-300';
      case 'Processing':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400 border-amber-300';
      case 'Cancelled':
        return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-400 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-navy-800 dark:text-slate-300 border-slate-300';
    }
  };

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Pending': return 1;
      case 'Processing': return 2;
      case 'Shipped': return 3;
      case 'Delivered': return 4;
      case 'Cancelled': return 0;
      default: return 1;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
            Order History & Consignment Tracking
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track dispatches, view courier tracking IDs, and download GST tax invoices.
          </p>
        </div>
        <Link
          to="/shop"
          className="text-xs font-bold text-water-600 dark:text-water-400 hover:underline flex items-center gap-1 self-start sm:self-auto"
        >
          <span>Shop More Equipment</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-44 rounded-2xl bg-slate-100 dark:bg-navy-800 animate-pulse"></div>
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-ice-50 dark:bg-navy-800 flex items-center justify-center mx-auto text-slate-400">
            <Package className="w-8 h-8 text-water-500" />
          </div>
          <h3 className="text-lg font-bold text-charcoal-500 dark:text-white">No Orders Placed Yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            You haven't placed any retail or wholesale orders yet. All future orders will appear here with live tracking.
          </p>
          <Link
            to="/shop"
            className="inline-block px-5 py-2.5 rounded-xl bg-water-500 text-white font-bold text-xs hover:bg-water-600 transition"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const stepIdx = getStepIndex(order.status);

            return (
              <div
                key={order.id}
                className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 shadow-subtle overflow-hidden"
              >
                {/* Order Top Strip */}
                <div className="p-4 sm:p-5 bg-ice-50 dark:bg-navy-800/60 border-b border-slate-200 dark:border-navy-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Order Placed</span>
                      <span className="font-bold text-charcoal-500 dark:text-white">
                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Order ID</span>
                      <span className="font-mono font-bold text-water-600 dark:text-cyan-400">
                        {order.orderNumber}
                      </span>
                    </div>

                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-semibold">Total Amount</span>
                      <span className="font-bold text-charcoal-500 dark:text-white">
                        ₹{order.grandTotal.toLocaleString('en-IN')}
                      </span>
                    </div>

                    {order.isDealerOrder && (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 font-bold text-[10px] uppercase">
                        Wholesale B2B
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>

                    <button
                      onClick={() => setSelectedInvoiceOrder(order)}
                      className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-charcoal-500 dark:text-slate-200 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5 transition"
                    >
                      <FileText className="w-3.5 h-3.5 text-water-500" />
                      <span>Invoice</span>
                    </button>
                  </div>
                </div>

                {/* Tracking Progress Steps */}
                {order.status !== 'Cancelled' && (
                  <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-navy-800/80 bg-white dark:bg-navy-900">
                    <div className="max-w-3xl mx-auto">
                      <div className="relative flex items-center justify-between">
                        {/* Connecting Line */}
                        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-navy-800 -translate-y-1/2 z-0"></div>
                        <div
                          className="absolute top-1/2 left-0 h-1 bg-water-500 -translate-y-1/2 z-0 transition-all duration-500"
                          style={{
                            width:
                              stepIdx === 1 ? '10%' : stepIdx === 2 ? '40%' : stepIdx === 3 ? '75%' : '100%',
                          }}
                        ></div>

                        {/* Steps */}
                        {[
                          { label: 'Order Placed', step: 1 },
                          { label: 'Processing', step: 2 },
                          { label: 'Shipped', step: 3 },
                          { label: 'Delivered', step: 4 },
                        ].map((s) => {
                          const isDone = stepIdx >= s.step;
                          return (
                            <div key={s.step} className="relative z-10 flex flex-col items-center">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition ${
                                  isDone
                                    ? 'bg-water-500 text-white shadow-md shadow-water-500/20'
                                    : 'bg-slate-200 dark:bg-navy-800 text-slate-500'
                                }`}
                              >
                                {isDone ? <CheckCircle2 className="w-4 h-4" /> : s.step}
                              </div>
                              <span className="text-[11px] font-semibold text-charcoal-500 dark:text-slate-300 mt-1.5 whitespace-nowrap">
                                {s.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Tracking Carrier & Consignment ID */}
                      {order.trackingNumber && (
                        <div className="mt-6 p-3 rounded-xl bg-ice-50 dark:bg-navy-800 flex flex-wrap items-center justify-between text-xs gap-2">
                          <div className="flex items-center gap-2">
                            <Truck className="w-4 h-4 text-water-500 shrink-0" />
                            <span>
                              Dispatched via <strong className="text-charcoal-500 dark:text-white">{order.carrier}</strong>
                            </span>
                          </div>
                          <div className="flex items-center gap-2 font-mono">
                            <span className="text-slate-400">Tracking AWB:</span>
                            <span className="font-bold text-water-600 dark:text-cyan-400">
                              {order.trackingNumber}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Items in this Order */}
                <div className="p-4 sm:p-6 space-y-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                    Order Items ({order.items.length})
                  </span>

                  <div className="divide-y divide-slate-100 dark:divide-navy-800">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="py-3 flex items-center justify-between gap-4 text-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-contain rounded-lg bg-white p-1 border border-slate-100 shrink-0"
                          />
                          <div>
                            <Link
                              to={`/product/${item.productId}`}
                              className="font-bold text-charcoal-500 dark:text-white hover:text-water-500 transition line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <span className="text-[11px] text-slate-400 font-mono">
                              SKU: {item.sku} • Qty: {item.quantity}
                            </span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="font-mono font-bold text-charcoal-500 dark:text-white">
                            ₹{item.totalPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="block text-[11px] text-slate-400">
                            (₹{item.unitPrice.toLocaleString('en-IN')} ea)
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Shipping Address note */}
                  <div className="pt-3 border-t border-slate-100 dark:border-navy-800 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>
                      Delivery Address: {order.shippingAddress.name}, {order.shippingAddress.street}, {order.shippingAddress.city} - {order.shippingAddress.pincode}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Invoice Modal */}
      {selectedInvoiceOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-2xl w-full border border-slate-200 dark:border-navy-700 shadow-2xl p-6 sm:p-8 space-y-6 my-8">
            
            {/* Invoice Top Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200 dark:border-navy-800">
              <div>
                <span className="font-extrabold text-2xl tracking-tight text-navy-500 dark:text-white">
                  FINE <span className="text-water-500">NOVA</span>
                </span>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Fine Nova Water Technologies Pvt. Ltd. • GSTIN: 29AABCF9871P1Z8
                </p>
                <p className="text-[11px] text-slate-400">
                  Outer Ring Road, Bengaluru, Karnataka 560103 • support@finenova.com
                </p>
              </div>

              <div className="text-right space-y-1">
                <button
                  onClick={() => setSelectedInvoiceOrder(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white mb-2 inline-block"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="text-xs font-bold uppercase tracking-wider text-charcoal-500 dark:text-white">
                  TAX INVOICE
                </div>
                <div className="text-xs font-mono font-bold text-water-600 dark:text-cyan-400">
                  {selectedInvoiceOrder.orderNumber}
                </div>
                <div className="text-[10px] text-slate-400">
                  Date: {new Date(selectedInvoiceOrder.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Bill To & Ship To */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-1 p-3 rounded-xl bg-ice-50 dark:bg-navy-800">
                <strong className="text-slate-400 uppercase text-[10px] block">Bill To Customer:</strong>
                <p className="font-bold text-charcoal-500 dark:text-white">{selectedInvoiceOrder.userName}</p>
                <p className="text-slate-500">{selectedInvoiceOrder.userPhone}</p>
                <p className="text-slate-500">{selectedInvoiceOrder.userEmail}</p>
                {selectedInvoiceOrder.dealerGstin && (
                  <p className="text-emerald-600 font-mono font-bold">GSTIN: {selectedInvoiceOrder.dealerGstin}</p>
                )}
              </div>

              <div className="space-y-1 p-3 rounded-xl bg-ice-50 dark:bg-navy-800">
                <strong className="text-slate-400 uppercase text-[10px] block">Shipping Destination:</strong>
                <p className="font-semibold text-charcoal-500 dark:text-white">{selectedInvoiceOrder.shippingAddress.name}</p>
                <p className="text-slate-500">{selectedInvoiceOrder.shippingAddress.street}</p>
                <p className="text-slate-500">
                  {selectedInvoiceOrder.shippingAddress.city}, {selectedInvoiceOrder.shippingAddress.state} - {selectedInvoiceOrder.shippingAddress.pincode}
                </p>
              </div>
            </div>

            {/* Invoice Line Items Table */}
            <div className="border border-slate-200 dark:border-navy-800 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-navy-800 text-slate-500">
                  <tr>
                    <th className="py-2.5 px-3">Item Description</th>
                    <th className="py-2.5 px-3 font-mono">SKU</th>
                    <th className="py-2.5 px-3 text-center">Qty</th>
                    <th className="py-2.5 px-3 text-right">Unit Price</th>
                    <th className="py-2.5 px-3 text-right">Total (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-800 font-medium">
                  {selectedInvoiceOrder.items.map((it, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                      <td className="py-2.5 px-3">{it.name}</td>
                      <td className="py-2.5 px-3 font-mono text-slate-400">{it.sku}</td>
                      <td className="py-2.5 px-3 text-center">{it.quantity}</td>
                      <td className="py-2.5 px-3 text-right font-mono">₹{it.unitPrice.toLocaleString('en-IN')}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold">
                        ₹{it.totalPrice.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals & Tax Breakdown */}
            <div className="flex justify-end text-xs">
              <div className="w-64 space-y-2">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal:</span>
                  <span className="font-mono">₹{selectedInvoiceOrder.subtotal.toLocaleString('en-IN')}</span>
                </div>
                {selectedInvoiceOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount:</span>
                    <span className="font-mono">- ₹{selectedInvoiceOrder.discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-500">
                  <span>Shipping:</span>
                  <span>{selectedInvoiceOrder.deliveryFee === 0 ? 'FREE' : `₹${selectedInvoiceOrder.deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>CGST (9%) + SGST (9%):</span>
                  <span className="font-mono">₹{selectedInvoiceOrder.taxAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-navy-700 flex justify-between font-bold text-sm text-navy-500 dark:text-cyan-400">
                  <span>Grand Total:</span>
                  <span className="font-mono">₹{selectedInvoiceOrder.grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Print & Close */}
            <div className="pt-4 border-t border-slate-200 dark:border-navy-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">
                Payment Ref: {selectedInvoiceOrder.razorpayPaymentId || 'Prepaid Verified'}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800 text-xs font-semibold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Tax Invoice</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedInvoiceOrder(null)}
                  className="px-4 py-2 rounded-xl bg-navy-500 text-white text-xs font-bold hover:bg-navy-600"
                >
                  Close
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
