// backend/src/models/AnnouncementModel.ts
import mongoose, { Document, Schema } from "mongoose";

export interface IAnnouncement extends Document {
  brandId: mongoose.Types.ObjectId;
  message: string;
  link?: string;
  
  // Styling
  backgroundColor: string;
  textColor: string;
  
  // Display Settings
  displayOrder: number;
  isActive: boolean;
  
  // Schedule
  startDate?: Date;
  endDate?: Date;
  
  // Type
  isMarquee: boolean; // Sliding or static
  
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const AnnouncementSchema = new Schema<IAnnouncement>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
      index: true
    },

    message: {
      type: String,
      required: true,
      trim: true
    },

    link: {
      type: String,
      trim: true
    },

    backgroundColor: {
      type: String,
      default: "#3B82F6" // Blue
    },

    textColor: {
      type: String,
      default: "#FFFFFF" // White
    },

    displayOrder: {
      type: Number,
      default: 0
    },

    isActive: {
      type: Boolean,
      default: true
    },

    startDate: {
      type: Date
    },

    endDate: {
      type: Date
    },

    isMarquee: {
      type: Boolean,
      default: true // Sliding by default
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

// Indexes
AnnouncementSchema.index({ brandId: 1, isActive: 1, displayOrder: 1 });

const Announcement = mongoose.models.Announcement || mongoose.model<IAnnouncement>("Announcement", AnnouncementSchema);

export default Announcement;