import mongoose from "mongoose";


const CategorySchema = new mongoose.Schema({
  brandId: { type: mongoose.Schema.Types.ObjectId, ref: "Brand" },
  name: String
});
