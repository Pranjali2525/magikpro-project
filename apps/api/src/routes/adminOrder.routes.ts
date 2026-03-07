import express from "express";
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  updateOrder,
  deleteOrder,
  getOrderStats
} from "../controllers/AdminOrderController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.use(protect);

router.get("/stats", getOrderStats);

router.route("/")
  .get(getOrders)
  .post(createOrder);

router.route("/:id")
  .get(getOrderById)
  .put(updateOrder)
  .delete(deleteOrder);

router.put("/:id/status", updateOrderStatus);

export default router;