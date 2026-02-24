import express from 'express';
import { signup, login, logout, getCurrentUser } from '../controllers/AuthController';
import { validateSignup, validateLogin } from '../middleware/userValidation.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import { protect } from '../middleware/userAuth.middleware';

const router = express.Router();

// Public routes - require brand validation
router.post('/signup', validateBrand, validateSignup, signup);
router.post('/login', validateBrand, validateLogin, login);

// Protected routes
router.post('/logout', protect, logout);
router.get('/me', protect, getCurrentUser);

export default router;