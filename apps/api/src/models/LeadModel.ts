import mongoose, { Document, Schema } from "mongoose";

export type LeadType = "distributor" | "contact" | "callback" | "newsletter";
export type LeadStatus = "new" | "contacted" | "qualified" | "converted" | "lost";

export interface ILead extends Document {
  brandId: mongoose.Types.ObjectId;
  type: LeadType;
  
  name: string;
  email: string;
  phone: string;
  
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  
  businessName?: string;
  businessType?: string;
  annualTurnover?: string;
  existingBrands?: string[];
  
  message: string;
  
  status: LeadStatus;
  assignedTo?: mongoose.Types.ObjectId; 
  notes: Array<{
    text: string;
    addedBy: mongoose.Types.ObjectId;
    addedAt: Date;
  }>;
  
  contactedAt?: Date;
  nextFollowUp?: Date;
  
  source: string; // e.g., "contact-form", "distributor-form", "website"
  userAgent?: string;
  ipAddress?: string;
  
  // Conversion
  convertedToUser?: mongoose.Types.ObjectId; // If lead becomes customer
  convertedAt?: Date;
  
  createdAt: Date;
  updatedAt: Date;
}

const LeadSchema = new Schema<ILead>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true
    },

    type: {
      type: String,
      enum: ["distributor", "contact", "callback", "newsletter"],
      default: "contact",
      required: true
    },

    // Contact Information
    name: {
      type: String,
      required: true,
      trim: true
    },
    
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    
    phone: {
      type: String,
      required: true,
      trim: true
    },

    // Location
    city: String,
    state: String,
    country: { type: String, default: "India" },
    pincode: String,

    // Business Details
    businessName: String,
    businessType: String,
    annualTurnover: String,
    existingBrands: [String],

    // Message
    message: {
      type: String,
      required: true
    },

    // Admin Management
    status: {
      type: String,
      enum: ["new", "contacted", "qualified", "converted", "lost"],
      default: "new"
    },

    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User"
    },

    notes: [
      {
        text: { type: String, required: true },
        addedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
        addedAt: { type: Date, default: Date.now }
      }
    ],

    // Follow-up
    contactedAt: Date,
    nextFollowUp: Date,

    // Source Tracking
    source: {
      type: String,
      default: "website"
    },
    userAgent: String,
    ipAddress: String,

    // Conversion
    convertedToUser: {
      type: Schema.Types.ObjectId,
      ref: "User"
    },
    convertedAt: Date
  },
  {
    timestamps: true
  }
);

LeadSchema.index({ brandId: 1, status: 1 });
LeadSchema.index({ createdAt: -1 });
LeadSchema.index({ email: 1 });
LeadSchema.index({ phone: 1 });

const Lead = mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);

export default Lead;