"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateProduct = void 0;
const validateProduct = (req, res, next) => {
    const { name, code, price, category } = req.body;
    const errors = {};
    // Name validation
    if (!name || typeof name !== 'string') {
        errors.name = 'Product name is required';
    }
    else if (name.trim().length < 3) {
        errors.name = 'Product name must be at least 3 characters long';
    }
    // Code validation
    const codeRegex = /^[a-zA-Z0-9-]+$/;
    if (!code || typeof code !== 'string') {
        errors.code = 'Product code is required';
    }
    else if (!codeRegex.test(code.trim())) {
        errors.code = 'Product code must be alphanumeric or hyphen only (e.g. PROD-101)';
    }
    // Price validation
    if (price === undefined || price === null || typeof price !== 'number') {
        errors.price = 'Product price is required and must be a number';
    }
    else if (price < 0) {
        errors.price = 'Product price cannot be negative';
    }
    // Category validation
    if (!category || typeof category !== 'string' || category.trim().length === 0) {
        errors.category = 'Product category is required';
    }
    if (Object.keys(errors).length > 0) {
        res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors,
        });
        return;
    }
    next();
};
exports.validateProduct = validateProduct;
