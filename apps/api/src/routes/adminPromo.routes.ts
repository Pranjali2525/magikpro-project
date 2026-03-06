// backend/src/routes/admin/promo.routes.ts
import express from "express";
import {
  getPromoCodes,
  getPromoById,
  createPromoCode,
  updatePromoCode,
  deletePromoCode,
  togglePromoStatus
} from "../controllers/AdminPromoController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getPromoCodes)
  .post(createPromoCode);

router.route("/:id")
  .get(getPromoById)
  .put(updatePromoCode)
  .delete(deletePromoCode);

router.put("/:id/toggle-status", togglePromoStatus);

export default router;