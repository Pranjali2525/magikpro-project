import mongoose, { Document, Schema } from "mongoose";

export interface IBlog extends Document {
  brandId: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  featuredImages: string[];
  seo: {
    title: string;
    description: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    brandId: {
      type: Schema.Types.ObjectId,
      ref: "Brand",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    content: {
      type: String,
      required: true
    },

    featuredImage: {
      type: String,
      default: ""
    },

    featuredImages: {
      type: [String],
      default: []
    },

    seo: {
      title: String,
      description: String
    }
  },
  {
    timestamps: true
  }
);

BlogSchema.pre("save", function () {
  try {
    if (this.isModified("title")) {
      this.slug = this.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
    }
  } catch (error) {
    throw error;
  }
});

const Blog = mongoose.models.Blog || mongoose.model<IBlog>("Blog", BlogSchema);

export default Blog;