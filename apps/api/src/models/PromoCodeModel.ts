// backend/src/models/PromoCodeModel.ts
import mongoose, { Document, Schema } from "mongoose";

export type DiscountType = "percentage" | "fixed";
export type PromoStatus = "active" | "inactive" | "expired";

export interface IPromoCode extends Document {
  brandId: mongoose.Types.ObjectId;
  code: string;
  description?: string;
  
  // Discount Details
  discountType: DiscountType;
  discountValue: number;
  minOrderValue?: number;
  maxDiscountAmount?: number;
  
  // Validity
  startDate: Date;
  endDate: Date;
  
  // Usage Limits
  usageLimit?: number; // Total times code can be used
  usedCount: number;
  perUserLimit?: number; // Times per customer
  
  // Applicability
  applicableProducts?: mongoose.Types.ObjectId[]; // Specific products (empty = all)
  applicableCategories?: mongoose.Types.ObjectId[]; // Specific categories
  excludeProducts?: mongoose.Types.ObjectId[];
  
  // Status
  status: PromoStatus;
  
  // Metadata
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const PromoCodeSchema = new Schema<IPromoCode>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
      index: true
    },

    code: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      unique: true
    },

    description: {
      type: String,
      trim: true
    },

    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true
    },

    discountValue: {
      type: Number,
      required: true,
      min: 0
    },

    minOrderValue: {
      type: Number,
      min: 0,
      default: 0
    },

    maxDiscountAmount: {
      type: Number,
      min: 0
    },

    startDate: {
      type: Date,
      required: true
    },

    endDate: {
      type: Date,
      required: true
    },

    usageLimit: {
      type: Number,
      min: 1
    },

    usedCount: {
      type: Number,
      default: 0,
      min: 0
    },

    perUserLimit: {
      type: Number,
      min: 1,
      default: 1
    },

    applicableProducts: [{
      type: Schema.Types.ObjectId,
      ref: "Product"
    }],

    applicableCategories: [{
      type: Schema.Types.ObjectId,
      ref: "Category"
    }],

    excludeProducts: [{
      type: Schema.Types.ObjectId,
      ref: "Product"
    }],

    status: {
      type: String,
      enum: ["active", "inactive", "expired"],
      default: "active"
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Indexes for faster queries
PromoCodeSchema.index({ brandId: 1, status: 1 });
PromoCodeSchema.index({ code: 1 });
PromoCodeSchema.index({ startDate: 1, endDate: 1 });

// Auto-update status based on dates
PromoCodeSchema.pre("save", function() {
    try{
  const now = new Date();
  if (this.endDate < now) {
    this.status = "expired";
  }
} catch (error) {
    throw error;
  }
  
});

const PromoCode = mongoose.models.PromoCode || mongoose.model<IPromoCode>("PromoCode", PromoCodeSchema);

export default PromoCode;