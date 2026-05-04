import express from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// POST /razorpay/create-order
router.post('/create-order', async (req, res) => {
  const { amount, paintingTitle, paintingId } = req.body;

  // Input validation
  if (!amount || !paintingTitle || !paintingId) {
    return res.status(400).json({
      error: 'Missing required fields: amount, paintingTitle, paintingId',
    });
  }

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({
      error: 'Amount must be a positive number (in paise)',
    });
  }

  const order = await razorpay.orders.create({
    amount,
    currency: 'INR',
    receipt: paintingId,
  });

  res.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
  });
});

// POST /razorpay/verify-payment
router.post('/verify-payment', async (req, res) => {
  const { orderId, paymentId, signature } = req.body;

  // Input validation
  if (!orderId || !paymentId || !signature) {
    return res.status(400).json({
      error: 'Missing required fields: orderId, paymentId, signature',
    });
  }

  // Fetch payment details
  const payment = await razorpay.payments.fetch(paymentId);

  // Verify signature
  const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET);
  hmac.update(`${orderId}|${paymentId}`);
  const generatedSignature = hmac.digest('hex');

  if (generatedSignature !== signature) {
    throw new Error('Payment signature verification failed');
  }

  res.json({
    success: true,
    paymentId,
    orderId,
  });
});

export default router;