import express from "express";
import { exportSalesCSV, exportOrdersCSV, exportCustomersCSV, getSalesReportTable, getOrdersReportTable, getCustomersReportTable } from "../controllers/AdminReportController";
import { protect } from "../middleware/adminAuth.middleware";

const router = express.Router();

router.get("/sales", protect, getSalesReportTable);
router.get("/orders", protect, getOrdersReportTable);
router.get("/customers", protect, getCustomersReportTable);
router.get("/sales/export", protect, exportSalesCSV);
router.get("/orders/export", protect, exportOrdersCSV);
router.get("/customers/export", protect, exportCustomersCSV);

export default router;