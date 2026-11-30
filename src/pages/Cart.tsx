import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { 
  Trash2, 
  ArrowRight, 
  ShoppingBag, 
  Tag, 
  ShieldCheck, 
  Truck, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  Store
} from 'lucide-react';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { isDealerApproved } = useAuth();
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    taxAmount,
    discount,
    couponCode,
    applyCoupon,
    removeCoupon,
    grandTotal,
    hasMoqViolations,
    moqErrors,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyCoupon(inputCoupon);
    setCouponFeedback(res);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-20 h-20 rounded-full bg-ice-50 dark:bg-navy-800 text-slate-400 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-10 h-10 text-water-500" />
        </div>
        <h2 className="text-2xl font-extrabold text-navy-500 dark:text-white">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Explore Fine Nova RO water purifiers, 100 GPD booster pumps, and filter replacement cartridges.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-xs sm:text-sm transition shadow-md shadow-water-500/20"
        >
          <span>Browse Products</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 dark:border-navy-800 gap-2">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-500 dark:text-white">
            {isDealerApproved ? 'Wholesale Bulk Cart' : 'Shopping Cart'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {items.length} unique product lines in your current purchase order
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 self-start sm:self-auto font-medium"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All Items</span>
        </button>
      </div>

      {/* MOQ Warning Banner for Dealers */}
      {isDealerApproved && hasMoqViolations && (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 flex items-start gap-3 text-xs text-amber-800 dark:text-amber-300">
          <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
          <div>
            <strong className="block font-bold">Wholesale Minimum Order Quantity (MOQ) Required</strong>
            <span>
              Some items in your bulk cart do not meet the minimum required wholesale unit quantity. Please adjust quantities to proceed to checkout.
            </span>
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Items Table / Cards */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 divide-y divide-slate-100 dark:divide-navy-800 overflow-hidden shadow-subtle">
            {items.map(({ product, quantity, pricePerUnit, isWholesale }) => {
              const itemTotal = pricePerUnit * quantity;
              const hasError = isDealerApproved && moqErrors[product.id];
              const minQty = isDealerApproved ? product.dealerMoq : 1;

              return (
                <div key={product.id} className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* Thumbnail */}
                  <Link
                    to={`/product/${product.id}`}
                    className="w-20 h-20 rounded-xl bg-ice-50 dark:bg-navy-800 p-2 shrink-0 border border-slate-100 dark:border-navy-700 flex items-center justify-center overflow-hidden"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain mix-blend-multiply dark:mix-blend-normal"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span className="font-mono text-water-600 dark:text-water-400 font-semibold">{product.sku}</span>
                      <span>•</span>
                      <span className="capitalize">{product.category}</span>
                      {isWholesale && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400 text-[10px] font-bold">
                          MOQ: {product.dealerMoq}
                        </span>
                      )}
                    </div>

                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-sm font-bold text-charcoal-500 dark:text-white hover:text-water-500 transition line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      ₹{pricePerUnit.toLocaleString('en-IN')} each
                    </div>

                    {hasError && (
                      <p className="text-[11px] text-rose-600 font-semibold flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{hasError}</span>
                      </p>
                    )}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="flex items-center border border-slate-200 dark:border-navy-700 rounded-xl overflow-hidden bg-white dark:bg-navy-800">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - (isDealerApproved ? product.dealerMoq : 1))}
                        className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 font-bold text-xs"
                      >
                        -
                      </button>
                      <span className="px-3 py-1.5 font-mono text-xs font-bold text-charcoal-500 dark:text-white">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + (isDealerApproved ? product.dealerMoq : 1))}
                        className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-700 font-bold text-xs"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right min-w-[90px]">
                      <div className="text-sm font-extrabold text-navy-500 dark:text-cyan-400">
                        ₹{itemTotal.toLocaleString('en-IN')}
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-[11px] text-slate-400 hover:text-rose-500 transition mt-0.5"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Order Summary Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-5 shadow-subtle sticky top-28">
            <h3 className="font-extrabold text-base text-navy-500 dark:text-white border-b border-slate-100 dark:border-navy-800 pb-3">
              Order Summary
            </h3>

            {/* Calculations Breakdown */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal ({items.reduce((acc, i) => acc + i.quantity, 0)} Items)</span>
                <span className="font-semibold text-charcoal-500 dark:text-white font-mono">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Coupon Discount ({couponCode})</span>
                  <span className="font-mono">- ₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1">
                  <span>Delivery Charges</span>
                  <Info className="w-3 h-3 text-slate-400" />
                </div>
                <span className="font-semibold font-mono">
                  {deliveryFee === 0 ? (
                    <span className="text-emerald-600 dark:text-emerald-400 uppercase text-[11px]">
                      FREE
                    </span>
                  ) : (
                    `₹${deliveryFee}`
                  )}
                </span>
              </div>

              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>Estimated GST (18% Included)</span>
                <span className="font-mono text-slate-500">
                  ₹{taxAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-navy-800 flex items-baseline justify-between text-base font-extrabold text-navy-500 dark:text-white">
                <span>Grand Total</span>
                <span className="text-xl text-navy-500 dark:text-cyan-400 font-mono">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Coupon Code Input */}
            <div className="pt-2 border-t border-slate-100 dark:border-navy-800">
              {couponCode ? (
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Coupon: {couponCode}</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-[11px] text-rose-600 hover:underline font-semibold"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCouponSubmit} className="space-y-2">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300">
                    Promo / Coupon Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. FINENOVA10"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs font-mono uppercase text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-navy-500 text-white text-xs font-bold hover:bg-navy-600 transition"
                    >
                      Apply
                    </button>
                  </div>
                  {couponFeedback && (
                    <p
                      className={`text-[11px] font-semibold ${
                        couponFeedback.success ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {couponFeedback.message}
                    </p>
                  )}
                  <p className="text-[10px] text-slate-400">
                    Try <code className="bg-slate-100 dark:bg-navy-800 px-1 py-0.5 rounded">FINENOVA10</code> (10% off) or <code className="bg-slate-100 dark:bg-navy-800 px-1 py-0.5 rounded">WELCOME500</code>
                  </p>
                </form>
              )}
            </div>

            {/* Checkout Action */}
            <button
              onClick={() => navigate('/checkout')}
              disabled={isDealerApproved && hasMoqViolations}
              className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md ${
                isDealerApproved && hasMoqViolations
                  ? 'bg-slate-200 dark:bg-navy-800 text-slate-400 cursor-not-allowed'
                  : 'bg-water-500 hover:bg-water-600 text-white shadow-water-500/25'
              }`}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Trust Assurance */}
            <div className="text-[11px] text-slate-400 space-y-1 text-center pt-2">
              <div className="flex items-center justify-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Razorpay Encrypted Test Checkout</span>
              </div>
              <p>Safe 256-bit SSL transaction • Genuine Brand Guarantee</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
