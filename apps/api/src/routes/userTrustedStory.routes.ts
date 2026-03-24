import express from "express";
import { getPublicTrustedStories } from "../controllers/TrustedStoryController";

const router = express.Router();

router.get("/", getPublicTrustedStories);

export default router;
