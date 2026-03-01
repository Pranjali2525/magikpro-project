import mongoose from "mongoose";

const BrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  domain: { type: String, required: true },

  logo: String,
  primaryColor: String,
  secondaryColor: String,

  email: String,
  phone: String,
  address: String,

  emailConfig: {
      host: { type: String, default: 'smtp.gmail.com' },
      port: { type: Number, default: 587 },
      secure: { type: Boolean, default: false },
      user: { type: String },
      password: { type: String },
      fromName: { type: String },
      fromEmail: { type: String }
    },

  emailTemplates: {
      welcome: { type: String },
      orderConfirmation: { type: String },
      orderStatus: { type: String },
      orderCancelled: { type: String },
      passwordReset: { type: String },
      deliveryConfirmation: { type: String }
    },  

  createdAt: { type: Date, default: Date.now }
});


const Brand = mongoose.models.Brand || mongoose.model("Brand", BrandSchema);

export default Brand;