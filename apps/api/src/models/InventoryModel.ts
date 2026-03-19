import mongoose, { Schema, Document } from "mongoose";

export interface IInventory extends Document {
  name: string;
  description: string;
  sku: string;
  image: string;
  price: number;
  stock: number;
  brand: mongoose.Types.ObjectId;
  gst: number;
}

const InventorySchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },

    sku: {
      type: String,
      required: true,
    },

    gst: {
  type: Number,
  default: 0 
},

    image: {
      type: String,
      default: ""
    },

     brand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Brand",
    required: true
  },

    price: {
      type: Number,
      required: true
    },

    stock: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model<IInventory>("Inventory", InventorySchema);