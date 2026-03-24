import express from "express";
import { protect } from "../middleware/adminAuth.middleware";
import { upload } from "../middleware/upload";
import {
  createTrustedStory,
  deleteTrustedStory,
  getAdminTrustedStories,
  updateTrustedStory,
} from "../controllers/TrustedStoryController";

const router = express.Router();

router.use(protect);

router.get("/", getAdminTrustedStories);
router.post("/", upload.single("media"), createTrustedStory);
router.put("/:id", upload.single("media"), updateTrustedStory);
router.delete("/:id", deleteTrustedStory);

export default router;
