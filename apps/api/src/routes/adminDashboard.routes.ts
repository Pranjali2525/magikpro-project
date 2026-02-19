// backend/src/routes/admin/dashboard.routes.ts
import express from "express";
import {
  getDashboardStats,
  getQuickStats
} from "../controllers/AdminDashboardController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

// All dashboard routes are protected
router.use(protect);

// Main dashboard stats
router.get("/", getDashboardStats);

// Quick stats for cards (lighter version)
router.get("/quick-stats", getQuickStats);

export default router;