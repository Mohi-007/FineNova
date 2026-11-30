import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { StorageAdapter } from '../services/storageAdapter';
import { MapLocationPicker } from '../components/common/MapLocationPicker';
import { RazorpayModal } from '../components/checkout/RazorpayModal';
import { PaymentVerificationResult } from '../services/razorpayService';
import { EmailService } from '../services/emailService';
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  ShieldCheck, 
  Building2, 
  CheckCircle2, 
  ArrowLeft, 
  AlertCircle,
  Lock,
  PackageCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Address, PaymentMethod, Order } from '../types';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { user, isDealerApproved } = useAuth();
  const { 
    items, 
    subtotal, 
    discount, 
    deliveryFee, 
    taxAmount, 
    grandTotal, 
    clearCart,
    couponCode 
  } = useCart();

  // Form State
  const defaultAddr = user?.savedAddresses?.[0];
  const [name, setName] = useState(user?.displayName || defaultAddr?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || defaultAddr?.phone || '+91 98765 43210');
  const [street, setStreet] = useState(defaultAddr?.street || 'Flat 402, Skyline Residency, Outer Ring Road');
  const [landmark, setLandmark] = useState(defaultAddr?.landmark || 'Opposite Tech Innovation Park');
  const [city, setCity] = useState(defaultAddr?.city || 'Bengaluru');
  const [state, setState] = useState(defaultAddr?.state || 'Karnataka');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '560103');
  const [lat, setLat] = useState(defaultAddr?.lat || 12.9279);
  const [lng, setLng] = useState(defaultAddr?.lng || 77.6271);

  // Payment Selection
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay');
  const [orderNotes, setOrderNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [generatedOrderNumber, setGeneratedOrderNumber] = useState('');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (items.length === 0 && !completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-xl font-bold">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500">Please add products before proceeding to checkout.</p>
        <Link to="/shop" className="inline-block px-5 py-2.5 rounded-xl bg-water-500 text-white font-bold text-xs">
          Browse Shop
        </Link>
      </div>
    );
  }

  const handleLocationSelected = (loc: { lat: number; lng: number; addressHint?: string }) => {
    setLat(loc.lat);
    setLng(loc.lng);
  };

  const initiateCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !street.trim() || !city.trim() || !pincode.trim()) {
      alert('Please fill in all required shipping address fields.');
      return;
    }

    const orderNum = `FN-${isDealerApproved ? 'B2B' : 'ORD'}-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setGeneratedOrderNumber(orderNum);

    if (paymentMethod === 'razorpay') {
      setShowRazorpayModal(true);
    } else {
      finalizeOrder(orderNum, {
        verified: true,
        paymentId: `offline_${paymentMethod}_${Date.now()}`,
        orderId: `order_${Date.now()}`,
        signature: 'offline_verified',
        mode: 'simulated_sandbox',
      });
    }
  };

  const finalizeOrder = async (orderNum: string, verificationResult: PaymentVerificationResult) => {
    setIsProcessing(true);
    setShowRazorpayModal(false);

    const shippingAddress: Address = {
      id: `addr-${Date.now()}`,
      name,
      phone,
      street,
      landmark,
      city,
      state,
      pincode,
      lat,
      lng,
    };

    const orderPayload: Omit<Order, 'id' | 'createdAt' | 'updatedAt'> = {
      orderNumber: orderNum,
      userId: user?.id || 'guest-user',
      userEmail: email,
      userName: name,
      userPhone: phone,
      isDealerOrder: isDealerApproved,
      dealerBusinessName: user?.dealerBusinessName,
      dealerGstin: user?.dealerGstin,
      items: items.map((i) => ({
        productId: i.product.id,
        sku: i.product.sku,
        name: i.product.name,
        image: i.product.images[0],
        quantity: i.quantity,
        unitPrice: i.pricePerUnit,
        totalPrice: i.pricePerUnit * i.quantity,
        isWholesale: i.isWholesale,
      })),
      shippingAddress,
      subtotal,
      discount,
      deliveryFee,
      taxAmount,
      grandTotal,
      paymentMethod,
      paymentStatus: 'paid',
      razorpayPaymentId: verificationResult.paymentId,
      razorpayOrderId: verificationResult.orderId,
      status: 'Processing',
      notes: orderNotes,
      carrier: 'Blue Dart Express',
      trackingNumber: `BD-${Math.floor(10000000 + Math.random() * 90000000)}`,
    };

    try {
      const created = await StorageAdapter.createOrder(orderPayload);
      
      // Dispatch email alert if provider is configured
      await EmailService.sendOrderConfirmation({
        orderNumber: created.orderNumber,
        customerEmail: created.userEmail,
        customerName: created.userName,
        grandTotal: created.grandTotal,
        itemsCount: created.items.length,
      });

      setCompletedOrder(created);
      clearCart();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err: any) {
      console.error('Failed to create order', err);
      alert('Error creating order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // If order successfully placed, show Confirmation Receipt Screen
  if (completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-300 dark:border-emerald-800">
          <PackageCheck className="w-8 h-8" />
        </div>

        <div>
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-300">
            Payment Verified & Confirmed
          </span>
          <h1 className="text-3xl font-extrabold text-navy-500 dark:text-white mt-3">
            Thank You, {completedOrder.userName}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Your Fine Nova order has been received and scheduled for dispatch.
          </p>
        </div>

        <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 text-left space-y-4 max-w-xl mx-auto shadow-subtle">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
            <div>
              <span className="text-[11px] text-slate-400">Order Reference</span>
              <p className="text-sm font-bold font-mono text-water-600 dark:text-cyan-400">
                {completedOrder.orderNumber}
              </p>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-slate-400">Amount Paid</span>
              <p className="text-sm font-bold font-mono text-charcoal-500 dark:text-white">
                ₹{completedOrder.grandTotal.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="text-xs space-y-1">
            <span className="font-semibold text-slate-500">Shipping To:</span>
            <p className="text-charcoal-500 dark:text-slate-200">
              {completedOrder.shippingAddress.name} ({completedOrder.shippingAddress.phone})
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              {completedOrder.shippingAddress.street}, {completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.state} - {completedOrder.shippingAddress.pincode}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-ice-50 dark:bg-navy-800 text-xs flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-400 block">Initial Tracking Code:</span>
              <span className="font-mono font-bold text-charcoal-500 dark:text-white">{completedOrder.trackingNumber}</span>
            </div>
            <span className="text-[11px] font-semibold text-water-600 dark:text-water-400">{completedOrder.carrier}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            to="/orders"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-navy-500 hover:bg-navy-600 text-white font-bold text-xs transition"
          >
            Track in Order History
          </Link>
          <Link
            to="/shop"
            className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-200 dark:border-navy-700 hover:bg-ice-50 dark:hover:bg-navy-800 text-charcoal-500 dark:text-slate-300 font-semibold text-xs transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link to="/cart" className="hover:text-water-500 flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Cart</span>
        </Link>
        <span>•</span>
        <span className="text-charcoal-500 dark:text-white font-semibold">Secure Checkout</span>
      </div>

      <form onSubmit={initiateCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Address & Leaflet Map Pinpoint */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Step 1: Delivery Address */}
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-5 shadow-subtle">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-navy-800">
              <span className="w-6 h-6 rounded-full bg-water-500 text-white text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="text-base font-bold text-navy-500 dark:text-white">
                Delivery & Consignment Address
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Full Name / Contact Person *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Phone Number (for Courier Delivery SMS) *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500 font-mono"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Email Address (for Digital Tax Invoice) *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Street Address / Flat / Building / Industrial Unit *
                </label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                  placeholder="e.g. Plot 12, Phase 2, Industrial Estate"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  Landmark (Optional)
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  State *
                </label>
                <input
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                  6-Digit Postal Pincode *
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500 font-mono"
                  required
                />
              </div>
            </div>

            {/* Interactive Leaflet Map for Accurate Technician / Delivery Dispatch */}
            <div className="pt-4 border-t border-slate-100 dark:border-navy-800">
              <label className="block text-xs font-bold text-navy-500 dark:text-white mb-2">
                Pinpoint Precise Delivery Coordinates on OpenStreetMap:
              </label>
              <MapLocationPicker
                initialLat={lat}
                initialLng={lng}
                onLocationSelected={handleLocationSelected}
                height="220px"
              />
            </div>
          </div>

          {/* Step 2: Payment Method */}
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-4 shadow-subtle">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-navy-800">
              <span className="w-6 h-6 rounded-full bg-water-500 text-white text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="text-base font-bold text-navy-500 dark:text-white">
                Payment Method Selection
              </h2>
            </div>

            <div className="space-y-3">
              {/* Razorpay Test Mode Option */}
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  paymentMethod === 'razorpay'
                    ? 'border-water-500 bg-water-50/50 dark:bg-water-950/30'
                    : 'border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'razorpay'}
                  onChange={() => setPaymentMethod('razorpay')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-charcoal-500 dark:text-white flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-water-500" />
                      Razorpay Test Mode (Cards, UPI, NetBanking)
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Test Sandbox
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    Authentic test gateway simulation. Pre-filled sandbox cards and test OTP for seamless evaluation.
                  </p>
                </div>
              </label>

              {/* Cash On Delivery / Direct Bank Transfer */}
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  paymentMethod === 'cod'
                    ? 'border-water-500 bg-water-50/50 dark:bg-water-950/30'
                    : 'border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <span className="text-xs font-bold text-charcoal-500 dark:text-white flex items-center gap-2">
                    <Truck className="w-4 h-4 text-emerald-500" />
                    Cash on Delivery (COD) / Pay upon Technician Installation
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    Pay safely at your doorstep after receiving genuine sealed packaging.
                  </p>
                </div>
              </label>

              {/* Bank Transfer (Wholesale / B2B) */}
              <label
                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                  paymentMethod === 'bank_transfer'
                    ? 'border-water-500 bg-water-50/50 dark:bg-water-950/30'
                    : 'border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={() => setPaymentMethod('bank_transfer')}
                  className="mt-1"
                />
                <div className="flex-1">
                  <span className="text-xs font-bold text-charcoal-500 dark:text-white flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-purple-500" />
                    Direct NEFT / RTGS Corporate Bank Transfer
                  </span>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                    Fine Nova Current Account details provided with B2B proforma commercial invoice.
                  </p>
                </div>
              </label>
            </div>

            {/* Order Notes */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Dispatch / Installation Instructions (Optional)
              </label>
              <textarea
                rows={2}
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="e.g. Call before delivery, morning preferred for installation..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-ice-50 dark:bg-navy-800 text-xs text-charcoal-500 dark:text-white"
              ></textarea>
            </div>
          </div>

        </div>

        {/* Right: Order Summary & Place Order CTA */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-800 p-6 space-y-4 shadow-subtle sticky top-28">
            <h3 className="font-extrabold text-base text-navy-500 dark:text-white border-b border-slate-100 dark:border-navy-800 pb-3">
              Order Review ({items.length} items)
            </h3>

            {/* Line items preview */}
            <div className="max-h-52 overflow-y-auto divide-y divide-slate-100 dark:divide-navy-800 pr-1">
              {items.map((item) => (
                <div key={item.product.id} className="py-2.5 flex items-center gap-3 text-xs">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-10 h-10 object-contain rounded bg-white p-1 border border-slate-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-charcoal-500 dark:text-white truncate">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Qty: {item.quantity} × ₹{item.pricePerUnit.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-charcoal-500 dark:text-white shrink-0">
                    ₹{(item.pricePerUnit * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="pt-3 border-t border-slate-100 dark:border-navy-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal</span>
                <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Discount</span>
                  <span className="font-mono">- ₹{discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Delivery</span>
                <span className="font-mono">
                  {deliveryFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Estimated GST (18%)</span>
                <span className="font-mono">₹{taxAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-navy-800 flex justify-between text-base font-extrabold text-navy-500 dark:text-cyan-400">
                <span>Payable</span>
                <span className="font-mono">₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3.5 rounded-xl bg-water-500 hover:bg-water-600 text-white font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-md shadow-water-500/25"
            >
              <Lock className="w-4 h-4" />
              <span>
                {paymentMethod === 'razorpay' ? 'Proceed to Razorpay Sandbox' : 'Confirm Order'} (₹{grandTotal.toLocaleString('en-IN')})
              </span>
            </button>

            <div className="text-[11px] text-slate-400 text-center space-y-1">
              <div className="flex items-center justify-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Test Mode Credentials • No Real Charge</span>
              </div>
              <p>Stored safely in Fine Nova Firestore database.</p>
            </div>
          </div>
        </div>

      </form>

      {/* Razorpay Test Modal */}
      <RazorpayModal
        isOpen={showRazorpayModal}
        onClose={() => setShowRazorpayModal(false)}
        amount={grandTotal}
        customerName={name}
        customerEmail={email}
        customerPhone={phone}
        orderNumber={generatedOrderNumber}
        onPaymentSuccess={(verification) => finalizeOrder(generatedOrderNumber, verification)}
      />

    </div>
  );
};
