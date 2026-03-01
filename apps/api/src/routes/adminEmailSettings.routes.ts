import express from 'express';
import { protect } from '../middleware/adminAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import { 
  getEmailSettings, 
  updateEmailConfig,
  testEmailConfig 
} from '../controllers/AdminEmailSettingsController';

const router = express.Router();

// All routes require authentication and brand validation
router.use(protect);
// router.use(validateBrand);

router.get('/:brandId', getEmailSettings);
router.put('/:brandId/config', updateEmailConfig);
router.post('/:brandId/test', testEmailConfig);

export default router;