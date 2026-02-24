import express from 'express';
import { protect } from '../middleware/userAuth.middleware';
import {
  getAddresses,
  getAddressById,
  createAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
} from '../controllers/UserAdressController';

const router = express.Router();

// All address routes are protected
router.use(protect);

// Address routes
router.get('/', getAddresses);
router.get('/:id', getAddressById);
router.post('/', createAddress);
router.put('/:id', updateAddress);
router.delete('/:id', deleteAddress);
router.patch('/:id/default', setDefaultAddress);

export default router;