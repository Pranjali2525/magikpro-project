// backend/src/routes/admin/settings.routes.ts
import express from "express";
import {
  getSiteSettings,
  updateSiteSettings
} from "../controllers/AdminSettingsController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.route("/:brandId")
  .get(getSiteSettings)
  .put(updateSiteSettings);

export default router;