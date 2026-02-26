import express from 'express';
import { 
  getAllBrands, 
  getBrandBySlug, 
  createBrand, 
  updateBrand, 
  deleteBrand 
} from '../controllers/brand.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/', getAllBrands);
router.get('/:slug', getBrandBySlug);

// Protected routes - admin only
router.post('/', authenticate, authorize('ADMIN'), createBrand);
router.put('/:id', authenticate, authorize('ADMIN'), updateBrand);
router.delete('/:id', authenticate, authorize('ADMIN'), deleteBrand);

export default router;
