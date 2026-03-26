import express from "express";
import {
  getAllReviews,
  deleteReview,
  updateTopReviewOrder
} from "../controllers/AdminReviewController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.get("/", getAllReviews);
router.delete("/:id", deleteReview);
router.patch("/:id/top", updateTopReviewOrder);

export default router;
