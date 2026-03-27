import express from "express";
import {
  createBlog,
  getBlogs,
  getBlogsByBrand,
  getBlogById,
  getBlogBySlug,
  updateBlog,
  deleteBlog
} from "../controllers/AdminBlogController";
import { protect } from "../middleware/adminAuth.middleware";
import { upload } from "../middleware/upload";

const router = express.Router();

router.use(protect);

router.route("/")
  .post(upload.single('featuredImageFile'), createBlog)
  .get(getBlogs);

router.get("/brand/:brandId", getBlogsByBrand);
router.get("/slug/:slug", getBlogBySlug);

router.route("/:id")
  .get(getBlogById)
  .put(upload.single('featuredImageFile'), updateBlog)
  .delete(deleteBlog);

export default router;