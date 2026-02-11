import crypto from "crypto";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY,
  key_secret: process.env.RAZORPAY_SECRET
});

export const createOrder = async (amount) => {
  return razorpay.orders.create({
    amount: amount * 100,
    currency: "INR"
  });
};



export const verifyPayment = (body) => {
  const generated = crypto
    .createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(body.razorpay_order_id + "|" + body.razorpay_payment_id)
    .digest("hex");

  return generated === body.razorpay_signature;
};
