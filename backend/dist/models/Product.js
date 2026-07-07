"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const mongoose_1 = require("mongoose");
const productSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
    },
    code: {
        type: String,
        required: [true, 'Product code is required'],
        unique: true,
        trim: true,
        uppercase: true,
    },
    price: {
        type: Number,
        required: [true, 'Product price is required'],
        min: [0, 'Product price cannot be negative'],
    },
    category: {
        type: String,
        required: [true, 'Product category is required'],
        trim: true,
    },
}, {
    timestamps: true,
});
// Pre-save hook to ensure the product code is trimmed and uppercase
productSchema.pre('save', function (next) {
    if (this.code) {
        this.code = this.code.trim().toUpperCase();
    }
    next();
});
exports.Product = (0, mongoose_1.model)('Product', productSchema);
