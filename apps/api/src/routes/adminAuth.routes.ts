import express from "express";
import { 
  setupAdmin,
  adminLogin, 
  adminLogout,
  getAdminProfile 
} from "../controllers/AdminAuthController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.post("/create", setupAdmin);       // Create first admin (only if none exists)
router.post("/login", adminLogin);        

router.post("/logout", protect, adminLogout);
router.get("/profile", protect, getAdminProfile);

export default router;