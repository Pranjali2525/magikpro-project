import express from "express";
import {
  getUsers,
  getUserById,
  updateUser,
  toggleUserStatus,
  deleteUser,
  getUserStats
} from "../controllers/AdminUserController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.get("/stats", getUserStats);

router.route("/")
  .get(getUsers);

router.route("/:id")
  .get(getUserById)
  .put(updateUser)
  .delete(deleteUser);

router.put("/:id/toggle-status", toggleUserStatus);

export default router;