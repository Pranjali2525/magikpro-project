import express from "express";
import {
  createInventory,
  getInventory,
  getInventoryById,
  updateInventory,
  deleteInventory,
  adjustStock
} from "../controllers/inventory.controller";

const router = express.Router();


router.post("/", createInventory);
router.get("/", getInventory);
router.get("/:id", getInventoryById);
router.put("/:id", updateInventory);
router.delete("/:id", deleteInventory);
router.patch("/:id/stock", adjustStock);

export default router;