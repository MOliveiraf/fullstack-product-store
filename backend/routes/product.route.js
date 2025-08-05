import express from 'express';

import { createProducts, deleteProduts, getProducts, updateProduts } from '../controllers/product.controller.js';

const router = express.Router();

router.get("/", getProducts);
router.post("/", createProducts);
router.put("/:id", updateProduts);
router.delete("/:id", deleteProduts);

export default router;