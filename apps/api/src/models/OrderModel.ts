// backend/src/models/OrderModel.ts
import mongoose, { Document, Schema } from "mongoose";

export interface IOrder extends Document {
  brandId: mongoose.Types.ObjectId;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city?: string;
    state?: string;
    pincode?: string;
    country?: string;
  };
  items: Array<{
    productId: mongoose.Types.ObjectId;
    name: string;
    slug: string;
    quantity: number;
    price: number;
    total: number;
  }>;
  subtotal: number;
  tax?: number;
  shippingCost?: number;
  discount?: number;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod?: "cash" | "card" | "upi" | "bank_transfer" | "razorpay";
  orderStatus: "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "returned";
  notes?: string;
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true
    },

    orderNumber: {
      type: String,
      // required: true,
      unique: true
    },

    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String, required: true },
      address: { type: String, required: true },
      city: String,
      state: String,
      pincode: String,
      country: { type: String, default: "India" }
    },

    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },
        name: { type: String, required: true },
        slug: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true, min: 0 },
        total: { type: Number, required: true }
      }
    ],

    subtotal: {
      type: Number,
      required: true,
      min: 0
    },

    tax: {
      type: Number,
      default: 0
    },

    shippingCost: {
      type: Number,
      default: 0
    },

    discount: {
      type: Number,
      default: 0
    },

    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending"
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "card", "upi", "bank_transfer", "razorpay"]
    },

    orderStatus: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled", "returned"],
      default: "pending"
    },

    notes: String,
    trackingNumber: String
  },
  {
    timestamps: true
  }
);

// Generate order number before saving
OrderSchema.pre("save", async function () {
  try {
    if (this.isNew) {
      const date = new Date();
      const year = date.getFullYear().toString().slice(-2);
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const day = date.getDate().toString().padStart(2, "0");
      const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");

      // Get brand prefix (first 3 letters of brand name)
      const Brand = mongoose.model("Brand");
      const brand = await Brand.findById(this.brandId);
      const prefix = (brand as any)?.name?.substring(0, 3).toUpperCase() || "ORD";

      this.orderNumber = `${prefix}${year}${month}${day}${random}`;
    }

  } catch (error) {
    throw error;
  }
});

// Create or get Order model
const Order = mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;