import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByBrand
} from "../controllers/AdminProductController";
import { protect } from "../middleware/adminAuth.middleware";
import { upload } from "../middleware/upload"; 

const router = express.Router();

router.use(protect);


router.route("/")
  .post(upload.array("images", 5), createProduct) 
  .get(getProducts);

router.get("/brand/:brandId", getProductsByBrand);

router.route("/:id")
  .get(getProductById)
  .put(upload.array("images", 5), updateProduct)
  .delete(deleteProduct);

export default router;