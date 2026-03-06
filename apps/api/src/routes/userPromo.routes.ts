// backend/src/routes/public/promo.routes.ts
import express from "express";
import { validatePromoCode } from "../controllers/AdminPromoController";

const router = express.Router();

router.post("/validate", validatePromoCode);

export default router;