import mongoose, { Document, Schema } from "mongoose";

export interface IInvoiceItem {
  productId?: mongoose.Types.ObjectId;
  name: string;
  quantity: number;
  price: number;
  discount?: number;
  gst: number;
  cgst: number;
  sgst: number;
  igst: number;
  total: number;
}

export interface IInvoice extends Document {
  invoiceNumber: string;
  type: "ORDER" | "DIRECT";
  orderId?: mongoose.Types.ObjectId;

  customer: {
    name: string;
    phone: string;
    email?: string; // ✅ ADDED
    address?: string;
  };

  items: IInvoiceItem[];

  subtotal: number;
  taxTotal: number;
  discountTotal: number;
  grandTotal: number;

  paymentMode: "CASH" | "UPI" | "CARD" | "BANK";
  paymentStatus: "PAID" | "UNPAID" | "PARTIAL";
  paidAmount: number;
  dueAmount: number;

  createdAt: Date;
  updatedAt: Date;
}

const InvoiceItemSchema = new Schema<IInvoiceItem>({
  productId: { type: Schema.Types.ObjectId, ref: "Product" },
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },

  gst: { type: Number, required: true },
  cgst: { type: Number, required: true },
  sgst: { type: Number, required: true },
  igst: { type: Number, required: true },

  total: { type: Number, required: true }
});

const InvoiceSchema = new Schema<IInvoice>(
  {
    invoiceNumber: { type: String, unique: true, required: true },

    type: {
      type: String,
      enum: ["ORDER", "DIRECT"],
      required: true
    },

    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order"
    },

    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: { type: String }, // ✅ ADDED
      address: String
    },

    items: [InvoiceItemSchema],

    subtotal: Number,
    taxTotal: Number,
    discountTotal: Number,
    grandTotal: Number,

    paymentMode: {
      type: String,
      enum: ["CASH", "UPI", "CARD", "BANK"]
    },

    paymentStatus: {
      type: String,
      enum: ["PAID", "UNPAID", "PARTIAL"],
      default: "UNPAID"
    },

    paidAmount: { type: Number, default: 0 },
    dueAmount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IInvoice>("Invoice", InvoiceSchema);