// backend/src/models/SiteSettingsModel.ts
import mongoose, { Document, Schema } from "mongoose";

export interface ISiteSettings extends Document {
  brandId: mongoose.Types.ObjectId;
  
  // Free Shipping
  freeShippingEnabled: boolean;
  freeShippingMinAmount: number;
  
  // Tax Settings
  taxEnabled: boolean;
  taxRate: number;
  
  // Currency
  currency: string;
  currencySymbol: string;
  
  // Miscellaneous
  minOrderAmount?: number;
  maxOrderAmount?: number;
  
  updatedBy: mongoose.Types.ObjectId;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
      unique: true,
      index: true
    },

    freeShippingEnabled: {
      type: Boolean,
      default: false
    },

    freeShippingMinAmount: {
      type: Number,
      default: 500,
      min: 0
    },

    taxEnabled: {
      type: Boolean,
      default: true
    },

    taxRate: {
      type: Number,
      default: 5,
      min: 0,
      max: 100
    },

    currency: {
      type: String,
      default: "INR"
    },

    currencySymbol: {
      type: String,
      default: "₹"
    },

    minOrderAmount: {
      type: Number,
      min: 0
    },

    maxOrderAmount: {
      type: Number,
      min: 0
    },

    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

const SiteSettings = mongoose.models.SiteSettings || mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);

export default SiteSettings;