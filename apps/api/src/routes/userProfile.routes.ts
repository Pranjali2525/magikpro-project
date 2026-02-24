import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import {
  getProfile,
  updateProfile,
  changePassword,
  uploadAvatar
} from '../controllers/UserProfileController';

const router = express.Router();

// All profile routes are protected
router.use(protect); // Apply auth middleware to all routes

// Profile routes
router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.post('/profile/change-password', changePassword);
router.post('/profile/avatar', uploadAvatar); // Will add multer later

export default router;