import mongoose, { Document, Schema } from 'mongoose';

export interface IBanner extends Document {
  brandId: mongoose.Types.ObjectId;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  mobileImage?: string;
  link?: string;
  buttonText?: string;
  buttonColor?: string;
  order: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BannerSchema = new Schema<IBanner>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: 'Brand',
      required: true,
      index: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    subtitle: {
      type: String,
      trim: true
    },

    description: {
      type: String,
      trim: true
    },

    image: {
      type: String,
      required: true
    },

    mobileImage: {
      type: String
    },

    link: {
      type: String
    },

    buttonText: {
      type: String,
      default: 'Shop Now'
    },

    buttonColor: {
      type: String,
      default: '#3B82F6'
    },

    order: {
      type: Number,
      default: 0
    },

    active: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Index for efficient queries
BannerSchema.index({ brandId: 1, order: 1, active: 1 });

const Banner = mongoose.models.Banner || mongoose.model<IBanner>('Banner', BannerSchema);

export default Banner;