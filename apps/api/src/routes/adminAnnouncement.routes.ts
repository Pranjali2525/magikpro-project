// backend/src/routes/admin/announcement.routes.ts
import express from "express";
import {
  getAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  toggleAnnouncement,
  reorderAnnouncements
} from "../controllers/AdminAnnouncementController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getAnnouncements)
  .post(createAnnouncement);

router.post("/reorder", reorderAnnouncements);

router.route("/:id")
  .put(updateAnnouncement)
  .delete(deleteAnnouncement);

router.put("/:id/toggle", toggleAnnouncement);

export default router;