import mongoose from "mongoose";


const ProductSchema = new mongoose.Schema({
  brandId: { type: mongoose.Schema.Types.ObjectId, ref: "Brand" },

  name: String,
  slug: String,
  description: String,

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  },

  price: Number,
  stock: Number,

  images: [String],

  ingredients: [String],
  benefits: [String],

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
});
