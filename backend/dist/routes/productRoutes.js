"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const productController_1 = require("../controllers/productController");
const validation_1 = require("../middleware/validation");
const router = (0, express_1.Router)();
// Route: GET /api/products
// Route: POST /api/products (validated)
router.route('/')
    .get(productController_1.getAllProducts)
    .post(validation_1.validateProduct, productController_1.createProduct);
// Route: PUT /api/products/:id (validated)
// Route: DELETE /api/products/:id
router.route('/:id')
    .put(validation_1.validateProduct, productController_1.updateProduct)
    .delete(productController_1.deleteProduct);
exports.default = router;
