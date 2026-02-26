import express from 'express';
import authRoutes from './auth.routes.js';
import brandRoutes from './brand.routes.js';
import productRoutes from './product.routes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/brands', brandRoutes);
router.use('/products', productRoutes);

// Health check
router.get('/health', (req: express.Request, res: express.Response) => {
  res.json({ status: 'ok', message: 'SoundMetric API is running' });
});

export default router;
