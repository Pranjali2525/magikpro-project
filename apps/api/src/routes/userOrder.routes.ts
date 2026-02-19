import express from "express";
import { createOrder, trackOrder } from "../controllers/UserOrderController";

const router = express.Router();

router.post("/", createOrder);
router.get("/track/:orderNumber", trackOrder);

export default router;