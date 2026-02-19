import express from "express";
import {
    getBlogsPublic,
    getBlogBySlugPublic
} from "../controllers/UserBlogController";

const router = express.Router();

router.get("/public", getBlogsPublic);
router.get("/public/:slug", getBlogBySlugPublic);




export default router;