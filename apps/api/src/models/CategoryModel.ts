import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  brandId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Brand",
    required: true 
  },
  name: { 
    type: String, 
    required: true 
  }
});

const Category = mongoose.models.Category || mongoose.model("Category", CategorySchema);

export default Category;