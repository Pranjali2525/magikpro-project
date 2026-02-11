import mongoose from "mongoose";


const LeadSchema = new mongoose.Schema({
  brandId: mongoose.Schema.Types.ObjectId,

  name: String,
  phone: String,
  city: String,
  message: String
});
