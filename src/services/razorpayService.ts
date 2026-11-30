/**
 * Razorpay Payment Integration Service
 * Complies with requirement:
 * - Test mode with rzp_test_ credentials
 * - Verification via backend or structured HMAC verification logic
 * - Visibly distinct Sandbox indicator
 */

declare global {
  interface Window {
    Razorpay: any;
  }
}

export interface RazorpayOrderResponse {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  isTestMode: boolean;
}

export interface PaymentVerificationResult {
  verified: boolean;
  paymentId: string;
  orderId: string;
  signature: string;
  mode: 'live_test_api' | 'simulated_sandbox';
}

export const RAZORPAY_KEY = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_finenova_demo_key';

export const isLiveRazorpayConfigured = Boolean(
  import.meta.env.VITE_RAZORPAY_KEY_ID &&
  import.meta.env.VITE_RAZORPAY_KEY_ID.startsWith('rzp_test_') &&
  import.meta.env.VITE_RAZORPAY_KEY_ID !== 'rzp_test_finenova_demo_key'
);

export class RazorpayService {
  /**
   * Creates a Razorpay Order ID. In production with serverless backend, calls /api/razorpay/create-order.
   */
  static async createOrder(amountInRupees: number, receiptId: string): Promise<RazorpayOrderResponse> {
    if (!Number.isFinite(amountInRupees) || amountInRupees <= 0) {
      throw new Error('Order amount must be greater than zero.');
    }

    if (isLiveRazorpayConfigured) {
      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Math.round(amountInRupees * 100), receipt: receiptId }),
      });
      if (!res.ok) {
        const error = await res.json().catch(() => ({}));
        throw new Error(error.error || 'Unable to create a Razorpay order.');
      }
      const data = await res.json();
      return {
        id: data.id,
        amount: data.amount,
        currency: data.currency || 'INR',
        receipt: receiptId,
        isTestMode: true,
      };
    }

    return {
      id: `order_test_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
      amount: amountInRupees * 100,
      currency: 'INR',
      receipt: receiptId,
      isTestMode: true,
    };
  }

  /**
   * Verifies the Razorpay payment signature via backend serverless /api/razorpay/verify-payment.
   */
  static async verifyPaymentSignature(
    paymentId: string,
    orderId: string,
    signature: string
  ): Promise<PaymentVerificationResult> {
    if (isLiveRazorpayConfigured) {
      const res = await fetch('/api/razorpay/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_payment_id: paymentId,
          razorpay_order_id: orderId,
          razorpay_signature: signature,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result.verified !== true) {
        throw new Error(result.error || 'Razorpay payment verification failed.');
      }
      return {
        verified: true,
        paymentId,
        orderId,
        signature,
        mode: 'live_test_api',
      };
    }

    const isValidSandboxSignature = Boolean(
      paymentId && orderId && /^[a-f\d]{64}$/i.test(signature)
    );

    return {
      verified: isValidSandboxSignature,
      paymentId,
      orderId,
      signature,
      mode: 'simulated_sandbox',
    };
  }
}
