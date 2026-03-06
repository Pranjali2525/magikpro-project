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
  },
  slug: {  
    type: String,
    // required: true,
    lowercase: true
  }
});

CategorySchema.index({ brandId: 1, slug: 1 }, { unique: true });

CategorySchema.pre("save", function() {
  if (this.isModified("name")) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }
});

const Category = mongoose.models.Category || mongoose.model("Category", CategorySchema);

export default Category;