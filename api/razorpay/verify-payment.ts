// Vercel Serverless Function: Verify Razorpay Payment Signature
// Cryptographically computes HMAC-SHA256 signature to prevent payment fraud

import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keySecret) {
    return res.status(500).json({
      error: 'Server secret RAZORPAY_KEY_SECRET is not configured.'
    });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({
      error: 'Missing order_id, payment_id, or signature for verification'
    });
  }

  try {
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const isMatch = generatedSignature === razorpay_signature;

    if (isMatch) {
      return res.status(200).json({
        verified: true,
        message: 'Payment signature verified successfully',
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
      });
    } else {
      return res.status(400).json({
        verified: false,
        error: 'Invalid payment signature. Payment rejected.',
      });
    }
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Signature calculation failed' });
  }
}
