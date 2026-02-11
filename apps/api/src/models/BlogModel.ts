import mongoose from "mongoose";


const BlogSchema = new mongoose.Schema({
  brandId: mongoose.Schema.Types.ObjectId,

  title: String,
  slug: String,
  content: String,
  featuredImage: String,

  seo: {
    title: String,
    description: String
  }
});
