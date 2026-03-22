import mongoose, { Document, Schema } from "mongoose";

export interface ITrustedStory extends Document {
  brandId: mongoose.Types.ObjectId;
  customerName: string;
  location?: string;
  quote?: string;
  mediaUrl: string;
  mediaType: "video" | "image";
  displayOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TrustedStorySchema = new Schema<ITrustedStory>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true,
      index: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    quote: {
      type: String,
      trim: true,
      default: "",
    },
    mediaUrl: {
      type: String,
      required: true,
      trim: true,
    },
    mediaType: {
      type: String,
      enum: ["video", "image"],
      required: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

TrustedStorySchema.index({ brandId: 1, active: 1, displayOrder: 1 });

const TrustedStory =
  mongoose.models.TrustedStory ||
  mongoose.model<ITrustedStory>("TrustedStory", TrustedStorySchema);

export default TrustedStory;
