import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import { validateBrand } from '../middleware/userBrand.middleware';
import { downloadInvoice } from '../controllers/UserOrderInvoiceController';

const router = express.Router();

// All invoice routes require authentication and brand validation
router.use(protect);
router.use(validateBrand);

router.get('/:orderId', downloadInvoice);

export default router;