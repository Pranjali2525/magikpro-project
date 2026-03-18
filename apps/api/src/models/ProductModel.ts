import mongoose, { Document, Schema } from "mongoose";

export interface IProduct extends Document {
  brandId: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  categoryId: mongoose.Types.ObjectId;
  price: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  stock: number;
  images: string[];
  hoverImageIndex?: number;
  ingredients: string[];
  benefits: string[];
  usageInstructions?: string;
  nutrition: {
    calories: string;
    protein: string;
    fat: string;
    carbs: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  createdAt: Date;
  updatedAt: Date;
}


const ProductSchema = new Schema<IProduct>({

  brandId: { type: mongoose.Schema.Types.ObjectId, ref: "Brand", required: true },

  name: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    // required: true,
    // unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: true
  },

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    // required: true
  },

  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0,
    required: false
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviewCount: {
    type: Number,
    min: 0,
    default: 0
  },
  stock: {
    type: Number,
    // required: true,
    min: 0,
    default: 0
  },

  images: [{
    type: String,
    required: true
  }],

  hoverImageIndex: {
    type: Number,
    min: 0,
    required: false
  },

  ingredients: [String],
  benefits: [String],

  usageInstructions: { 
    type: String,
    required: false
  },

  nutrition: {
    calories: String,
    protein: String,
    fat: String,
    carbs: String
  },

  seo: {
    title: String,
    description: String,
    keywords: [String]
  }
},
  {
    timestamps: true
  }
);


ProductSchema.pre("save", function () {
  try {
    if (this.isModified("name")) {
      this.slug = this.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }
  } catch (error) {
    throw error;
  }

});

export default mongoose.model<IProduct>("Product", ProductSchema);