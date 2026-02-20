import express from "express";
import {
  submitContactForm,
  submitDistributorEnquiry,
  requestCallback
} from "../controllers/UserContactUsController";

const router = express.Router();

router.post("/contact", submitContactForm);
router.post("/distributor-enquiry", submitDistributorEnquiry);
router.post("/callback", requestCallback);

export default router;