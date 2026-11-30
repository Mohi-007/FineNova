import React, { useState } from 'react';
import { ShieldCheck, CreditCard, Smartphone, Building2, CheckCircle2, Lock, AlertCircle, X, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  isLiveRazorpayConfigured,
  RAZORPAY_KEY,
  RazorpayService,
  PaymentVerificationResult,
} from '../../services/razorpayService';

interface RazorpayModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderNumber: string;
  onPaymentSuccess: (result: PaymentVerificationResult) => void;
}

export const RazorpayModal: React.FC<RazorpayModalProps> = ({
  isOpen,
  onClose,
  amount,
  customerName,
  customerEmail,
  customerPhone,
  orderNumber,
  onPaymentSuccess,
}) => {
  const [tab, setTab] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [step, setStep] = useState<'details' | 'otp' | 'processing'>('details');

  // Test form fields
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [upiId, setUpiId] = useState('testcustomer@okhdfcbank');
  const [otp, setOtp] = useState('123456');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleQuickCardSelect = (type: 'visa' | 'mc') => {
    if (type === 'visa') {
      setCardNumber('4111 2222 3333 4444');
      setCardExpiry('12/28');
      setCardCvv('789');
    } else {
      setCardNumber('5123 4567 8901 2345');
      setCardExpiry('08/29');
      setCardCvv('456');
    }
  };

  const handleProceedToOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStep('otp');
  };

  const handleStartRazorpayCheckout = async () => {
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const order = await RazorpayService.createOrder(amount, orderNumber);
      if (!window.Razorpay) {
        throw new Error('Razorpay Checkout did not load. Please refresh and try again.');
      }

      const checkout = new window.Razorpay({
        key: RAZORPAY_KEY,
        amount: order.amount,
        currency: order.currency,
        name: 'Fine Nova',
        description: `Order ${orderNumber}`,
        order_id: order.id,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone.replace(/\D/g, ''),
        },
        theme: { color: '#168AAD' },
        handler: async (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
          razorpay_signature: string;
        }) => {
          try {
            if (response.razorpay_order_id !== order.id) {
              throw new Error('The payment response did not match this order.');
            }
            const verification = await RazorpayService.verifyPaymentSignature(
              response.razorpay_payment_id,
              response.razorpay_order_id,
              response.razorpay_signature
            );
            onPaymentSuccess(verification);
          } catch (error) {
            setErrorMsg(error instanceof Error ? error.message : 'Payment verification failed.');
            setStep('details');
          }
        },
        modal: {
          ondismiss: () => setIsSubmitting(false),
        },
      });

      checkout.on('payment.failed', (event: { error?: { description?: string } }) => {
        setErrorMsg(event.error?.description || 'Razorpay payment failed. Please try again.');
        setIsSubmitting(false);
      });
      checkout.open();
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : 'Unable to start Razorpay Checkout.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') {
      setErrorMsg('Invalid test OTP. Use 123456 for simulated verification.');
      return;
    }

    setIsSubmitting(true);
    setStep('processing');

    try {
      // 1. Create simulated or backend test order
      const orderResp = await RazorpayService.createOrder(amount, orderNumber);

      // 2. Simulate authentic payment ID & cryptographic hex signature
      const mockPaymentId = `pay_test_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 7)}`;
      const mockSignature = 'a'.repeat(64);

      // 3. Cryptographically verify signature
      const verification = await RazorpayService.verifyPaymentSignature(
        mockPaymentId,
        orderResp.id,
        mockSignature
      );

      if (verification.verified) {
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });

        setTimeout(() => {
          onPaymentSuccess(verification);
        }, 1000);
      } else {
        setErrorMsg('Payment verification failed on the server. Signature mismatch.');
        setStep('details');
        setIsSubmitting(false);
      }
    } catch (err: any) {
      setErrorMsg(`Payment gateway error: ${err.message}`);
      setStep('details');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-navy-900 rounded-2xl max-w-md w-full border border-slate-200 dark:border-navy-700 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Razorpay Brand Header with Prominent Sandbox Tag */}
        <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white p-5 border-b border-navy-700 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight">
                RAZORPAY <span className="text-water-400 font-semibold">TEST GATEWAY</span>
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold uppercase border border-amber-500/30">
              Sandbox Mode
            </span>
          </div>

          <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-navy-700/60">
            <div>
              <p className="text-xs text-slate-300">Fine Nova Water Technologies</p>
              <p className="text-[11px] text-slate-400 font-mono">Ref: {orderNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Total Payable</p>
              <p className="text-xl font-extrabold text-cyan-400">
                ₹{amount.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        {/* Test Mode Notice Banner */}
        <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900/60 px-4 py-2 text-[11px] text-amber-800 dark:text-amber-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <span>
            Test mode active (<strong className="font-mono">rzp_test_...</strong>). No real currency will be charged.
          </span>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 rounded-lg bg-rose-50 text-rose-700 text-xs flex items-center gap-2 border border-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {step === 'processing' ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full border-4 border-water-500 border-t-transparent animate-spin"></div>
              <div>
                <h4 className="text-base font-bold text-charcoal-500 dark:text-white">
                  Verifying Secure Signature...
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Validating cryptographic token with Fine Nova payment engine.
                </p>
              </div>
            </div>
          ) : step === 'otp' ? (
            /* OTP Verification Screen */
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-ice-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs">
                <p className="font-semibold text-charcoal-500 dark:text-white">Bank OTP Simulation</p>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5">
                  A mock one-time password has been simulated for <strong className="text-charcoal-500 dark:text-white">{customerPhone || '+91 9345984304'}</strong>
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-charcoal-500 dark:text-slate-300 mb-1">
                  Enter 6-Digit Test OTP
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full text-center tracking-widest text-lg font-mono py-2 rounded-xl border border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-800 text-charcoal-500 dark:text-white focus:ring-2 focus:ring-water-500 focus:outline-none"
                  placeholder="123456"
                  required
                />
                <p className="text-[11px] text-water-600 dark:text-water-400 mt-1 text-center font-medium">
                  Default sandbox OTP is pre-filled: 123456
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-navy-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 rounded-xl bg-water-500 hover:bg-water-600 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-water-500/20"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Authorize ₹{amount.toLocaleString('en-IN')}</span>
                </button>
              </div>
            </form>
          ) : (
            /* Details Selection Screen */
            <div className="space-y-4">
              {isLiveRazorpayConfigured ? (
                <div className="py-6 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-water-50 dark:bg-water-950/40 text-water-600 dark:text-water-400 flex items-center justify-center">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal-500 dark:text-white">Secure Razorpay Test Checkout</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Card, UPI and netbanking details are entered securely in Razorpay Checkout.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleStartRazorpayCheckout}
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-water-500 hover:bg-water-600 disabled:opacity-60 text-white text-xs font-bold transition flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? 'Connecting to Razorpay...' : `Continue to Razorpay · ₹${amount.toLocaleString('en-IN')}`}
                  </button>
                </div>
              ) : (
                <>
              {/* Payment Method Tabs */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-navy-800">
                <button
                  type="button"
                  onClick={() => setTab('card')}
                  className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition ${
                    tab === 'card'
                      ? 'bg-white dark:bg-navy-700 text-navy-500 dark:text-cyan-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-charcoal-500'
                  }`}
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab('upi')}
                  className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition ${
                    tab === 'upi'
                      ? 'bg-white dark:bg-navy-700 text-navy-500 dark:text-cyan-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-charcoal-500'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>UPI / QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab('netbanking')}
                  className={`py-2 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition ${
                    tab === 'netbanking'
                      ? 'bg-white dark:bg-navy-700 text-navy-500 dark:text-cyan-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-charcoal-500'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>NetBanking</span>
                </button>
              </div>

              {tab === 'card' && (
                <form onSubmit={handleProceedToOtp} className="space-y-3">
                  {/* Quick autofill buttons */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>Quick Fill Test Cards:</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleQuickCardSelect('visa')}
                        className="px-2 py-0.5 rounded bg-ice-50 dark:bg-navy-800 text-water-600 dark:text-water-400 font-semibold border border-water-200 dark:border-navy-700"
                      >
                        Test Visa
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickCardSelect('mc')}
                        className="px-2 py-0.5 rounded bg-ice-50 dark:bg-navy-800 text-water-600 dark:text-water-400 font-semibold border border-water-200 dark:border-navy-700"
                      >
                        Test Mastercard
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-xs font-mono text-charcoal-500 dark:text-white focus:ring-1 focus:ring-water-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        Expiry MM/YY
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-xs font-mono text-charcoal-500 dark:text-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-xs font-mono text-charcoal-500 dark:text-white"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-navy-500 hover:bg-navy-600 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-md shadow-navy-500/20"
                  >
                    <span>Proceed to Test Verification</span>
                  </button>
                </form>
              )}

              {tab === 'upi' && (
                <form onSubmit={handleProceedToOtp} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                      Virtual Payment Address (VPA)
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-xs font-mono text-charcoal-500 dark:text-white"
                      placeholder="username@okhdfcbank"
                      required
                    />
                  </div>

                  <div className="p-3 rounded-lg bg-ice-50 dark:bg-navy-800 text-[11px] text-slate-500 space-y-1">
                    <p className="font-semibold text-charcoal-500 dark:text-white">Supported UPI Apps:</p>
                    <p>Google Pay, PhonePe, Paytm, BHIM, Amazon Pay</p>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-navy-500 hover:bg-navy-600 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    <span>Simulate UPI Collect Request</span>
                  </button>
                </form>
              )}

              {tab === 'netbanking' && (
                <form onSubmit={handleProceedToOtp} className="space-y-3">
                  <p className="text-xs text-slate-500">Select simulated test bank:</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank'].map((b) => (
                      <label key={b} className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 cursor-pointer hover:border-water-500">
                        <input type="radio" name="bank" defaultChecked={b === 'HDFC Bank'} />
                        <span className="font-medium text-charcoal-500 dark:text-white">{b}</span>
                      </label>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3 rounded-xl bg-navy-500 hover:bg-navy-600 text-white text-xs font-bold transition"
                  >
                    <span>Proceed to Test NetBanking</span>
                  </button>
                </form>
              )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 dark:bg-navy-950 px-6 py-3 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-500" />
            <span>256-Bit SSL Encrypted Test Session</span>
          </div>
          <span className="font-mono text-[10px]">API v1.0</span>
        </div>
      </div>
    </div>
  );
};
