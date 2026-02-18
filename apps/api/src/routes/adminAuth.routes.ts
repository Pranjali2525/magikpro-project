// backend/src/routes/admin/auth.routes.ts
import express from "express";
import { 
  setupAdmin,
  adminLogin, 
  adminLogout,
  getAdminProfile 
} from "../controllers/AdminAuthController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

// Public routes (no authentication required)
router.post("/create", setupAdmin);       // Create first admin (only if none exists)
router.post("/login", adminLogin);        // Admin login

// Protected routes (require authentication)
router.post("/logout", protect, adminLogout);
router.get("/profile", protect, getAdminProfile);

export default router;