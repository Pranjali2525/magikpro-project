import mongoose from "mongoose";


const OrderSchema = new mongoose.Schema({
  brandId: { type: mongoose.Schema.Types.ObjectId, ref: "Brand" },

  orderNumber: String,

  customer: {
    name: String,
    phone: String,
    email: String,
    address: String
  },

  items: [
    {
      productId: mongoose.Schema.Types.ObjectId,
      name: String,
      quantity: Number,
      price: Number
    }
  ],

  totalAmount: Number,

  paymentStatus: String,
  orderStatus: String
});
