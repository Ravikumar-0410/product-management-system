"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getAllProducts = void 0;
const Product_1 = require("../models/Product");
/**
 * @desc    Fetch all products
 * @route   GET /api/products
 * @access  Public
 */
const getAllProducts = async (req, res, next) => {
    try {
        const products = await Product_1.Product.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: products.length,
            data: products,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getAllProducts = getAllProducts;
/**
 * @desc    Create a new product
 * @route   POST /api/products
 * @access  Public
 */
const createProduct = async (req, res, next) => {
    try {
        const { name, code, price, category } = req.body;
        // Normalize code to uppercase
        const formattedCode = code.trim().toUpperCase();
        const product = new Product_1.Product({
            name: name.trim(),
            code: formattedCode,
            price,
            category: category.trim(),
        });
        const savedProduct = await product.save();
        res.status(201).json({
            success: true,
            data: savedProduct,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.createProduct = createProduct;
/**
 * @desc    Update a product by ID
 * @route   PUT /api/products/:id
 * @access  Public
 */
const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, code, price, category } = req.body;
        // Normalize code if provided
        const formattedCode = code ? code.trim().toUpperCase() : undefined;
        const updatedProduct = await Product_1.Product.findByIdAndUpdate(id, {
            name: name?.trim(),
            code: formattedCode,
            price,
            category: category?.trim(),
        }, {
            new: true, // Return the updated document
            runValidators: true, // Run schema validation on update
        });
        if (!updatedProduct) {
            res.status(404).json({
                success: false,
                message: `Product with ID ${id} not found`,
            });
            return;
        }
        res.status(200).json({
            success: true,
            data: updatedProduct,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.updateProduct = updateProduct;
/**
 * @desc    Delete a product by ID
 * @route   DELETE /api/products/:id
 * @access  Public
 */
const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedProduct = await Product_1.Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            res.status(404).json({
                success: false,
                message: `Product with ID ${id} not found`,
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
            data: deletedProduct,
        });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteProduct = deleteProduct;
