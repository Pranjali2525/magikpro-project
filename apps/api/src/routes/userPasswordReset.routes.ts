import express from 'express';
import {
  forgotPassword,
  resetPassword,
  verifyResetToken
} from '../controllers/UserPasswordResetController';

const router = express.Router();

// Public routes (no auth required)
router.post('/forgot', forgotPassword);
router.post('/reset', resetPassword);
router.get('/verify/:token', verifyResetToken);

export default router;