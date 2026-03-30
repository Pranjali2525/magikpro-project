import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes";

import adminAuthRoutes from "./routes/adminAuth.routes";
import inventoryRoutes from "./routes/inventory.routes";
import adminProductRoutes from "./routes/adminProduct.routes";
import adminBrandRoutes from "./routes/brand.routes";
import adminCategoryRoutes from "./routes/category.routes";
import adminBlogRoutes from "./routes/adminBlog.routes";
import adminOrderRoutes from "./routes/adminOrder.routes"
import adminUserRoutes from "./routes/adminUser.routes";
import adminDashboardRoutes from "./routes/adminDashboard.routes";
import adminLeadRoutes from "./routes/adminLead.routes";
import adminEmailSettingsRoutes from './routes/adminEmailSettings.routes';
import adminBannerRoutes from './routes/adminBanner.routes';
import adminPromoRoutes from "./routes/adminPromo.routes";
import adminAnnouncementRoutes from "./routes/adminAnnouncement.routes";
import adminSettingsRoutes from "./routes/adminSettings.routes";
import adminReportRoutes from "./routes/adminReport.routes";
import adminTrustedStoryRoutes from "./routes/adminTrustedStory.routes";
import adminReviewRoutes from "./routes/adminReview.routes";

import userMyOrderRoutes from './routes/userMyOrder.routes';
import userBlogRoutes from "./routes/userBlog.routes";
import userContactRoutes from "./routes/userContactUs.routes";
import userProfileRoutes from "./routes/userProfile.routes";
import addressRoutes from './routes/userAddress.routes';
import userAboutUsRoutes from "./routes/userAboutUs.routes";
import userProductRoutes from './routes/userProduct.routes';
import userCartRoutes from './routes/userCart.routes';
import userCheckoutRoutes from './routes/userCheckout.routes';
import userWishlistRoutes from './routes/userWishlist.routes';
import userPasswordResetRoutes from './routes/userPasswordReset.routes';
import homeRoutes from './routes/home.routes';
import userOrderInvoiceRoutes from './routes/userOrderInvoice.routes';
import userCategoryRoutes from './routes/userCategory.routes';
import userPromoRoutes from "./routes/userPromo.routes";
import userAnnouncementRoutes from './routes/userAnnouncement.routes';
import userSettingsRoutes from './routes/userSiteSettings.routes';
import userReviewRoutes from './routes/userReview.routes';
import userTrustedStoryRoutes from './routes/userTrustedStory.routes';
import invoiceRoutes from "./routes/invoice.routes";
import path from "path";
import dns from "dns";

dns.setServers(["0.0.0.0", "8.8.8.8"])

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

// CORS
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://magikpro.local:3000",
      "http://nutrinative.local:3000",
      "http://magikpro.local:3001",
      "http://nutrinative.local:3001",
      /\.localhost:\d+$/
    ],
    credentials: true,
  })
);




mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("Mongo Error", err));


app.get("/", (_, res) => {
  res.send("🚀 MagikPro API Running");
});
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminAuthRoutes);
app.use("/api/admin/products", adminProductRoutes);
app.use("/api/inventory", inventoryRoutes);

app.use("/api/brands", adminBrandRoutes);
app.use("/api/categories", adminCategoryRoutes);
app.use("/api/admin/blogs", adminBlogRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/leads", adminLeadRoutes);
app.use('/api/admin/email-settings', adminEmailSettingsRoutes);
app.use('/api/admin/banners', adminBannerRoutes);
app.use("/api/admin/promos", adminPromoRoutes);
app.use("/api/admin/announcements", adminAnnouncementRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/admin/reports", adminReportRoutes);
app.use("/api/admin/trusted-stories", adminTrustedStoryRoutes);
app.use("/api/admin/reviews", adminReviewRoutes);

app.use('/api/orders', userMyOrderRoutes);
app.use("/api/blogs", userBlogRoutes)
app.use("/api", userContactRoutes);
app.use('/api/user', userProfileRoutes);
app.use('/api/user/addresses', addressRoutes);
app.use('/api/brand', userAboutUsRoutes);
app.use('/api/products', userProductRoutes);
app.use('/api/cart', userCartRoutes);
app.use('/api/checkout', userCheckoutRoutes);
app.use('/api/wishlist', userWishlistRoutes);
app.use('/api/password-reset', userPasswordResetRoutes);
app.use('/api/home', homeRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use('/api/invoice', userOrderInvoiceRoutes);
app.use('/api/public/categories', userCategoryRoutes);
app.use('/api/public/announcements', userAnnouncementRoutes);
app.use('/api/public/promos', userPromoRoutes);
app.use('/api/public/settings', userSettingsRoutes);
app.use('/api/reviews', userReviewRoutes);
app.use('/api/public/trusted-stories', userTrustedStoryRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
