import { Router } from 'express';
import {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController';
import { validateProduct } from '../middleware/validation';

const router = Router();

// Route: GET /api/products
// Route: POST /api/products (validated)
router.route('/')
  .get(getAllProducts)
  .post(validateProduct, createProduct);

// Route: PUT /api/products/:id (validated)
// Route: DELETE /api/products/:id
router.route('/:id')
  .put(validateProduct, updateProduct)
  .delete(deleteProduct);

export default router;
