import express from "express";
import {
  createBrand,
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand
} from "../controllers/brandController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.route("/")
  .post(createBrand)
  .get(getBrands);

router.route("/:id")
  .get(getBrandById)
  .put(updateBrand)
  .delete(deleteBrand);

export default router;