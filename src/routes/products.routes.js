import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductById } from '../controllers/products.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/products', getAllProducts);
router.get('/products/:id', getProductById);
router.post('/products/create', authenticateToken, createProduct);
router.delete('/products/:id', authenticateToken, deleteProduct);

export default router;
