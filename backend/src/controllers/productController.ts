import { Request, Response, NextFunction } from 'express';
import { Product } from '../models/Product';

/**
 * @desc    Fetch all products
 * @route   GET /api/products
 * @access  Public
 */
export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new product
 * @route   POST /api/products
 * @access  Public
 */
export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, code, price, category } = req.body;
    
    // Normalize code to uppercase
    const formattedCode = code.trim().toUpperCase();

    const product = new Product({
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
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update a product by ID
 * @route   PUT /api/products/:id
 * @access  Public
 */
export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, code, price, category } = req.body;

    // Normalize code if provided
    const formattedCode = code ? code.trim().toUpperCase() : undefined;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        name: name?.trim(),
        code: formattedCode,
        price,
        category: category?.trim(),
      },
      {
        new: true, // Return the updated document
        runValidators: true, // Run schema validation on update
      }
    );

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
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a product by ID
 * @route   DELETE /api/products/:id
 * @access  Public
 */
export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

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
  } catch (error) {
    next(error);
  }
};
