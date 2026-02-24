import express from 'express';
import { getBrandAboutPage } from '../controllers/UserAboutUsController';
import { validateBrand } from '../middleware/userBrand.middleware';

const router = express.Router();

// Single route for about page - gets ALL brand data
router.get('/about', validateBrand, getBrandAboutPage);

export default router;