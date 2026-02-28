import mongoose, { Document, Schema } from 'mongoose';

export interface IWishlistItem {
  productId: mongoose.Types.ObjectId;
  addedAt: Date;
  productSnapshot: {
    name: string;
    slug: string;
    price: number;
    image: string;
    inStock: boolean;
  };
}

export interface IWishlist extends Document {
  userId: mongoose.Types.ObjectId;
  brand: string;
  items: IWishlistItem[];
  totalItems: number;
  createdAt: Date;
  updatedAt: Date;
}

const WishlistItemSchema = new Schema<IWishlistItem>({
  productId: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  addedAt: {
    type: Date,
    default: Date.now,
  },
  productSnapshot: {
    name: { type: String, required: true },
    slug: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, default: '' },
    inStock: { type: Boolean, default: true },
  },
});

const WishlistSchema = new Schema<IWishlist>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true, 
      index: true,
    },

    brand: {
      type: String,
      enum: ['magikpro', 'nutrinative'],
      required: true,
      index: true,
    },

    items: [WishlistItemSchema],

    totalItems: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Update totalItems before saving
WishlistSchema.pre('save', function () {
  this.totalItems = this.items.length;
});

const Wishlist = mongoose.models.Wishlist || mongoose.model<IWishlist>('Wishlist', WishlistSchema);

export default Wishlist;