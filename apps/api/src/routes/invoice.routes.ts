// src/routes/invoice.routes.ts
import express from "express";
import {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updateInvoice,
  deleteInvoice,
  generateInvoiceFromOrder
} from "../controllers/invoice.controller";
import { downloadInvoicePDF } from "../controllers/invoicePdf.controller";

const router = express.Router();

router.post("/create", createInvoice);
router.get("/", getInvoices);
router.get("/:id", getInvoiceById);
router.put("/:id", updateInvoice);
router.delete("/:id", deleteInvoice);
router.post("/generate-from-order/:orderId", generateInvoiceFromOrder);
router.get("/pdf/:id", downloadInvoicePDF);

export default router;