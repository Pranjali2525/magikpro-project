import Razorpay from 'razorpay';
import crypto from 'crypto';

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID! || 'rzp_test_DtCuAcztnIMxzF',
  key_secret: process.env.RAZORPAY_KEY_SECRET! || 'bzDi9X0FN0pBVcA9tLuB1txL',
});

export const razorpayService = {
  // Create Razorpay order
  createOrder: async (amount: number, receipt: string) => {
    try {
      const options = {
        amount: amount * 100, // Razorpay expects amount in paise
        currency: 'INR',
        receipt: receipt,
        payment_capture: 1, // Auto capture
      };

      const order = await razorpay.orders.create(options);
      return order;
    } catch (error) {
      console.error('Razorpay create order error:', error);
      throw new Error('Failed to create payment order');
    }
  },

  // Verify payment signature
  verifyPayment: (orderId: string, paymentId: string, signature: string) => {
    try {
      const body = orderId + '|' + paymentId;
      const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
        .update(body.toString())
        .digest('hex');

      return expectedSignature === signature;
    } catch (error) {
      console.error('Razorpay verify payment error:', error);
      return false;
    }
  },

  // Get payment details
  getPaymentDetails: async (paymentId: string) => {
    try {
      const payment = await razorpay.payments.fetch(paymentId);
      return payment;
    } catch (error) {
      console.error('Razorpay get payment error:', error);
      throw new Error('Failed to fetch payment details');
    }
  },
};