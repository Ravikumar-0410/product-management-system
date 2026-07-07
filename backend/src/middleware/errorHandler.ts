import { Request, Response, NextFunction } from 'express';

// Standard error handler for uncaught routes / 404s
export const notFoundHandler = (req: Request, res: Response, next: NextFunction): void => {
  res.status(404).json({
    success: false,
    message: `Not Found - ${req.originalUrl}`,
  });
};

// Global error catcher
export const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('🔥 Error caught by global handler:', err);

  // Mongoose duplicate key error (e.g. unique product code)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    const value = err.keyValue ? err.keyValue[field] : '';
    res.status(400).json({
      success: false,
      message: 'Duplicate key error',
      errors: {
        [field]: `Product ${field} '${value}' already exists. It must be unique.`,
      },
    });
    return;
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors: { [key: string]: string } = {};
    Object.keys(err.errors).forEach((key) => {
      errors[key] = err.errors[key].message;
    });
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
    return;
  }

  // Cast error (e.g. invalid MongoDB ObjectId)
  if (err.name === 'CastError') {
    res.status(400).json({
      success: false,
      message: `Invalid identifier: ${err.value}`,
    });
    return;
  }

  // Default server error
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? undefined : err.stack,
  });
};
