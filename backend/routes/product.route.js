import express from 'express';
import { upload } from '../middlewares/multer.js';
import { adminOnly } from '../middlewares/auth.middleware.js';
import {
  addProduct,
  listProducts,
  singleProduct,
  changeStock,
} from '../controllers/product.controllers.js';

const router = express.Router();

router.post('/add', upload.array(['image']), adminOnly, addProduct);
router.get('/list', listProducts);
router.get('/list/:id', singleProduct);
router.put('/stock', adminOnly, changeStock);

export default router;
